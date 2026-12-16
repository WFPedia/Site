<script setup lang="ts">
import { computed, onMounted, onUnmounted, watch } from 'vue'
import { ElPagination } from 'element-plus'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-input.css'
import 'element-plus/theme-chalk/el-pagination.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import { useData, useRoute, useRouter } from 'vitepress'
import {
  useActiveTag,
  useArticles,
  useCurrentPageNum,
  useGlobalAuthor,
  useHomeConfig
} from 'wf-blog-config'
import BlogItem from './BlogItem.vue'

const { frontmatter } = useData()
const globalAuthor = useGlobalAuthor()
const docs = useArticles()

const activeTag = useActiveTag()

const activeTagLabel = computed(() => activeTag.value.label)

const wikiList = computed(() => {
  const topList = docs.value.filter(v => !v.meta.hidden && !!v.meta.top)
  topList.sort((a, b) => {
    const aTop = a?.meta?.top
    const bTop = b?.meta.top
    return Number(aTop) - Number(bTop)
  })
  const data = docs.value.filter(
    v => v.meta.date && v.meta.title && !v.meta.top && !v.meta.hidden
  )
  data.sort((a, b) => +new Date(b.meta.date) - +new Date(a.meta.date))
  return topList.concat(data)
})

const filterData = computed(() => {
  if (!activeTagLabel.value)
    return wikiList.value
  return wikiList.value.filter(v =>
    v.meta?.tag?.includes(activeTagLabel.value)
  )
})

const home = useHomeConfig()
const pageSize = computed(
  () => frontmatter.value.blog?.pageSize || home?.value?.pageSize || 6
)
const currentPage = useCurrentPageNum()
const currentWikiData = computed(() => {
  const startIdx = (currentPage.value - 1) * pageSize.value
  const endIdx = startIdx + pageSize.value
  return filterData.value.slice(startIdx, endIdx)
})

const router = useRouter()
const route = useRoute()
const lastPage = computed(() => Math.max(1, Math.ceil(filterData.value.length / pageSize.value)))

function handleUpdatePageNum(page: number) {
  if (currentPage.value === page) return
  currentPage.value = page
  const url = new URL(window.location.href)
  if (page === 1) url.searchParams.delete('pageNum')
  else url.searchParams.set('pageNum', String(page))
  router.go(url.pathname + url.search)
  window.scrollTo({ top: 0, behavior: 'auto' })
}

function refreshCurrentPage() {
  const value = Number(new URLSearchParams(location.search).get('pageNum'))
  currentPage.value = Number.isInteger(value) && value > 0 ? Math.min(value, lastPage.value) : 1
}

// Leave VitePress and the other theme plugins' router hooks intact.
onMounted(() => {
  refreshCurrentPage()
  window.addEventListener('popstate', refreshCurrentPage)
})
onUnmounted(() => window.removeEventListener('popstate', refreshCurrentPage))
watch([() => route.path, activeTagLabel], refreshCurrentPage, { flush: 'post' })
</script>

<template>
  <ul data-pagefind-ignore="all">
    <li v-for="v in currentWikiData" :key="v.route">
      <BlogItem
        :route="v.route"
        :title="v.meta.title"
        :description="v.meta.description"
        :description-h-t-m-l="v.meta.descriptionHTML"
        :date="v.meta.date"
        :tag="v.meta.tag"
        :cover="v.meta.cover"
        :author="v.meta.author || globalAuthor"
        :pin="v.meta.top"
        :external-url="v.meta.externalUrl"
      />
    </li>
  </ul>
  <p v-if="!currentWikiData.length" class="no-results">No guides match this category. <a href="/blog-home/">Show all guides</a></p>
  <ClientOnly>
    <div class="el-pagination-wrapper">
      <ElPagination
        v-if="lastPage > 1"
        size="small"
        background
        :current-page="currentPage"
        :page-size="pageSize"
        :total="filterData.length"
        layout="prev, pager, next, jumper"
        @update:current-page="handleUpdatePageNum"
      />
    </div>
  </ClientOnly>
</template>

<style lang="scss" scoped>
.no-results, .el-pagination-wrapper {
  padding-block: 12px 24px;
  text-align: center;
}
.no-results a { color: var(--vp-c-brand-1); }
.el-pagination-wrapper {
  :deep(.el-pagination) {
    justify-content: center;
    flex-wrap: wrap;
    row-gap: 12px;
    --el-pagination-button-bg-color: var(--vp-c-bg);
    --el-pagination-hover-color: var(--vp-c-brand-1);
  }
  :deep(.el-pager li.number),
  :deep(.el-pagination button) {
    min-width: 32px;
    height: 32px;
    border-radius: 6px;
  }
  :deep(.el-pagination__jump) { margin-inline: 8px 0; }
  :deep(.el-pagination li.is-active.number) {
    background-color: var(--vp-c-brand-2);
  }
  :deep(.el-pagination button:hover) {
    color: var(--vp-c-brand-2);
  }

  :deep(.el-pager li:not(.is-active):hover) {
    color: var(--vp-c-brand-2);
  }
  :deep(.el-input__wrapper.is-focus) {
    box-shadow: 0 0 0 1px var(--vp-c-brand-2) inset;
  }
}
</style>
