import { createContentLoader, type DefaultTheme } from 'vitepress'
import { sidebar } from '../sidebar'

export interface Guide {
  name: string
  topic: 'Farming' | 'Missions' | 'Bosses'
  order: number
  art: string
  keywords: string
  recommended: boolean
  archived?: boolean
  section?: string
  byline: string
  description: string
  href: string
  external: boolean
  chapters: { label: string, href: string }[]
}

declare const data: Guide[]
export { data }

function chapters(items: DefaultTheme.SidebarItem[], section = ''): Guide['chapters'] {
  return items.flatMap(({ text, link, items }) => {
    if (items) return chapters(items, text)
    return link && text ? [{ label: (section ? section + ' · ' : '') + text, href: link }] : []
  })
}

// Only explicitly marked landing pages enter the directory. No article HTML is shipped here.
export default createContentLoader('posts/**/*.md', {
  transform(pages) {
    const catalog: Guide[] = []
    const routes = new Set(pages.map(page => page.url.replace(/\.html$/, '')))
    for (const { url, frontmatter: meta } of pages) {
      const entry = meta.guide
      if (!entry) continue
      const path = url.replace(/\.html$/, '')
      const external = meta.externalUrl
      if (external && !/^https:\/\//i.test(external)) throw new Error('Invalid external URL in ' + url)
      if (!entry.name || !['Farming', 'Missions', 'Bosses'].includes(entry.topic) ||
          !Number.isFinite(entry.order) || !meta.description || !meta.author || !entry.art) {
        throw new Error('Incomplete guide metadata in ' + url)
      }
      const group = Object.entries(sidebar).find(([prefix]) => path.startsWith(prefix + '/'))
      const links = group ? chapters(group[1]).filter(chapter => chapter.href !== path) : []
      for (const { href } of links) {
        if (!routes.has(href)) throw new Error('Missing chapter ' + href + ' in ' + path)
      }
      const href = external || path
      if (catalog.some(item => item.href === href)) throw new Error('Duplicate guide destination ' + href)
      catalog.push({
        name: entry.name, topic: entry.topic, order: entry.order, art: entry.art,
        section: group?.[0], archived: !!entry.archived, recommended: !!entry.recommended,
        keywords: [entry.keywords, meta.author, meta.title].join(' '),
        byline: entry.byline || meta.author, description: meta.description,
        href, external: !!external, chapters: links,
      })
    }
    return catalog.sort((a, b) => a.order - b.order)
  },
})
