<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { data as guides } from '../.vitepress/data/guides.data'
import CustomCard from './Cards/CustomCard.vue'
import './library.css'

const props = defineProps<{ externalOnly?: boolean }>()
const topics = ['All guides', 'Farming', 'Missions', 'Bosses', 'Archive'] as const
type Topic = typeof topics[number]
const topic = ref<Topic>('All guides')
const list = ref(false)
const input = ref<HTMLInputElement>()
const results = ref<HTMLElement>()
const query = ref('')
const words = computed(() => query.value.trim().toLowerCase().split(/\s+/).filter(Boolean))
const entries = computed(() => guides.filter(item => !props.externalOnly || item.external))
const filters = computed(() => topics.filter(name => name !== 'Archive' || entries.value.some(item => item.archived)))
const visible = computed(() => entries.value.flatMap(guide => {
  if (topic.value === 'Archive') {
    if (!guide.archived) return []
  } else if (topic.value !== 'All guides' && (guide.archived || topic.value !== guide.topic)) {
    return []
  }

  const label = [guide.name, guide.topic, guide.description, guide.keywords, guide.byline].join(' ').toLowerCase()
  const text = label + ' ' + guide.chapters.map(chapter => chapter.label).join(' ').toLowerCase()
  if (!words.value.every(word => text.includes(word))) return []

  const matches = !words.value.length ? [] : guide.chapters.filter(({ label: chapter }) => {
    const name = chapter.toLowerCase()
    return words.value.some(word => name.includes(word)) &&
      words.value.every(word => name.includes(word) || label.includes(word))
  })
  return [{ guide, matches }]
}))

const sections = computed(() => {
  const active = visible.value.filter(item => !item.guide.archived)
  const archive = visible.value.filter(item => item.guide.archived)
  const grouped = !props.externalOnly && !words.value.length && topic.value === 'All guides'
  return [
    { title: 'Recommended', kind: 'recommended', items: grouped ? active.filter(item => item.guide.recommended) : [] },
    { title: grouped ? 'Other Guides' : '', kind: 'other', items: grouped ? active.filter(item => !item.guide.recommended) : active },
    { title: 'Archive', kind: 'archived', items: archive },
  ].filter(section => section.items.length)
})

function reset() {
  query.value = ''
  topic.value = 'All guides'
  input.value?.focus()
}

// Keep free text out of page URLs and GA4 history measurement. Still accept old shared links.
const searchKey = props.externalOnly ? 'wfpedia:external-query' : 'wfpedia:guide-query'
function restore() {
  const url = new URL(window.location.href)
  const params = url.searchParams
  topic.value = filters.value.find(t => t.toLowerCase() === params.get('topic')) || 'All guides'
  if (params.has('q')) {
    query.value = (params.get('q') || '').slice(0, 100)
    params.delete('q')
    history.replaceState(history.state, '', url)
  } else {
    try { query.value = sessionStorage.getItem(searchKey) || '' } catch { /* Storage is optional. */ }
  }
  list.value = params.get('view') === 'list'
}
onMounted(() => {
  restore()
  window.addEventListener('popstate', restore)
})
onUnmounted(() => window.removeEventListener('popstate', restore))
watch(query, value => {
  try {
    if (value) sessionStorage.setItem(searchKey, value.slice(0, 100))
    else sessionStorage.removeItem(searchKey)
  } catch { /* Filtering also works without storage. */ }
})
watch([topic, list], () => {
  const url = new URL(window.location.href)
  for (const [key, value] of Object.entries({
    topic: topic.value !== 'All guides' ? topic.value.toLowerCase() : '',
    view: list.value ? 'list' : '',
  })) {
    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  if (window.location.href !== url.href) history.replaceState(history.state, '', url)
})
</script>

<template>
  <section id="guides" class="library" aria-label="Guide directory">
    <header class="frame introduction">
      <h1 v-if="externalOnly">External Guides</h1>
      <h2 v-else class="heading">Guide Collection</h2>
        <form class="finder" role="search" aria-label="Filter the guide directory"
          @submit.prevent="results?.focus()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="7.25" /><path d="M16 16L21 21" />
          </svg>
          <input ref="input" v-model="query" type="search" aria-label="Filter guides by name, resource or Warframe"
            placeholder="Search guides or frames…" autocomplete="off" maxlength="100"
            @keydown.esc="query = ''" />
          <button v-if="query" type="button" aria-label="Clear search" @click="query = ''; input?.focus()">×</button>
          <button v-else type="submit" aria-label="Go to results">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 12h16m-7-7 7 7-7 7" />
            </svg>
          </button>
        </form>
    </header>

    <div ref="results" class="frame results" tabindex="-1">
      <div class="toolbar">
        <div class="filters" role="group" aria-label="Guide category">
          <button v-for="filter in filters" :key="filter" type="button" :aria-pressed="topic === filter"
            @click="topic = filter">{{ filter }}</button>
        </div>
        <span class="counter" role="status">{{ visible.length }} {{ visible.length === 1 ? 'guide' : 'guides' }}</span>
        <div class="views" role="group" aria-label="Guide layout">
          <button type="button" :aria-pressed="!list" aria-label="Grid view" title="Grid view" @click="list = false">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <rect v-for="(pos, index) in [[2,2],[11.5,2],[2,11.5],[11.5,11.5]]" :key="index"
                :x="pos[0]" :y="pos[1]" width="6.5" height="6.5" rx="1.2" />
            </svg>
          </button>
          <button type="button" :aria-pressed="list" aria-label="List view" title="List view" @click="list = true">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M2 4h1m4 0h11M2 10h1m4 0h11M2 16h1m4 0h11" />
            </svg>
          </button>
        </div>
      </div>
      <section v-for="section in sections" :key="section.kind" :class="['card-group', section.kind]">
        <h2 v-if="section.title" class="card-group-title">{{ section.title }}</h2>
        <p v-if="section.kind === 'archived'" class="notice">Game updates changed these methods. These guides are kept for reference.</p>
        <ul class="guides" :class="{ rows: list }">
          <CustomCard v-for="item in section.items" :key="item.guide.href" :guide="item.guide" :matches="item.matches" :list="list" />
        </ul>
      </section>
      <div v-if="!sections.length" class="empty">
        <h2>No matching guides</h2>
        <p>Try a resource or Warframe name, or search all pages in the navigation bar.</p>
        <button type="button" @click="reset">Clear all filters</button>
      </div>
      <div class="below">
        <a :href="withBase('/community')">Find a squad →</a>
        <a :href="withBase('/posts/site/contact')">Suggest a correction →</a>
      </div>
    </div>
  </section>
</template>
