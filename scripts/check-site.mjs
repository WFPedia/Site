// Verify generated pages on a case-sensitive path set, including on Windows.
import { readdir, readFile } from 'node:fs/promises'
import { resolve, relative, sep } from 'node:path'

const root = resolve('docs/.vitepress/dist')
const origin = 'https://wfpedia.com'
const files = new Set()
const pages = new Map()
const failures = new Set()
let checked = 0

for (const file of await readdir(root, { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue
  const local = resolve(file.parentPath, file.name)
  const path = '/' + relative(root, local).split(sep).join('/')
  files.add(path)
  if (path.endsWith('.html')) {
    const html = await readFile(local, 'utf8')
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]))
    pages.set(path, { html, ids })
  }
}
for (const required of ['/index.html', '/blog-home/index.html', '/posts/external/index.html', '/404.html', '/sitemap.xml']) {
  if (!files.has(required)) failures.add('Missing ' + required)
}
for (const [path, { html }] of pages) {
  const base = origin + path.replace(/\/index\.html$/, '/').replace(/\.html$/, '')
  for (const [, href] of html.matchAll(/<(?:a|img|script|link|source|video)\b[^>]*?\s(?:href|src)="([^"]+)"/gi)) {
    const url = new URL(href.replaceAll('&amp;', '&'), base)
    if (url.origin !== origin) continue
    const name = decodeURIComponent(url.pathname)
    const target = [name, name + '.html', name.replace(/\/$/, '') + '/index.html'].find(file => files.has(file))
    const fragment = decodeURIComponent(url.hash.slice(1))
    if (!target || (fragment && pages.has(target) && !pages.get(target).ids.has(fragment))) {
      failures.add(path + ' → ' + href)
    }
    checked++
  }
}
console.log(pages.size, 'HTML pages,', checked, 'local references,', failures.size, 'problems')
if (failures.size) {
  console.error([...failures].join('\n'))
  process.exitCode = 1
}
