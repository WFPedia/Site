<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { data as guides } from '../.vitepress/data/guides.data'

const { page, frontmatter } = useData()
const retired = computed(() => guides.some(guide => guide.archived && guide.section &&
  ('/' + page.value.relativePath).startsWith(guide.section + '/')))
const external = computed(() => {
  const url = frontmatter.value.externalUrl
  return typeof url === 'string' && url.startsWith('https://') ? url : ''
})
</script>

<template>
  <p v-if="retired" class="archive-note">Archived guide · Game updates changed this method.</p>
  <a v-else-if="external" :href="external" target="_blank" rel="noopener noreferrer">
    Open {{ frontmatter.title }} ↗
  </a>
</template>

<style scoped>
.archive-note, a { display: inline-block; font-weight: 600; font-size: 14px; margin-bottom: 16px; }
.archive-note { color: var(--vp-c-warning-1); }
a { color: var(--vp-c-brand-1); }
a:hover { text-decoration: underline; }
</style>
