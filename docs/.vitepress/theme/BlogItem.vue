<script lang="ts" setup>
import { withBase } from 'vitepress'
import { computed } from 'vue'
import { wrapperCleanUrls } from 'wf-blog-utils'
import { useCleanUrls, useFormatShowDate, useImageStyle } from 'wf-blog-config'

interface ArticleCardProps {
  route: string
  title: string
  date: string | Date
  sticky?: number
  description?: string
  descriptionHTML?: string
  tag?: string[]
  author?: string
  cover?: string | false
  pin?: number
  externalUrl?: string
}

const props = defineProps<ArticleCardProps>()

const formatShowDate = useFormatShowDate()

const showTime = computed(() => {
  return formatShowDate.value(props.date)
})
const cleanUrls = useCleanUrls()
const externalLink = computed(() => {
  const value = props.externalUrl?.trim()
  if (!value) return undefined

  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : undefined
  }
  catch {
    return undefined
  }
})
const link = computed(() => externalLink.value ?? withBase(wrapperCleanUrls(!!cleanUrls, props.route)))

const imageStyle = useImageStyle()
const coverPreview = computed(() => imageStyle.value.coverPreview)

const resultCover = computed(() => {
  if (!props.cover) {
    return ''
  }
  const baseCover = withBase(props.cover)
  const coverRule = [coverPreview.value]
    .flat()
    .filter(v => !!v)
    .find((coverRule) => {
      if (!coverRule) {
        return false
      }
      return coverRule.rule instanceof RegExp ? coverRule.rule.test(baseCover) : baseCover.includes(coverRule.rule)
    })

  if (!coverRule) {
    return baseCover
  }
  const { suffix, replace, rule } = coverRule
  if (!replace && suffix) {
    return `${baseCover}${suffix}`
  }
  if (typeof replace === 'function') {
    return replace(baseCover)
  }
  if (typeof replace === 'string') {
    return baseCover.replace(rule, replace)
  }

  return baseCover
})
</script>

<template>
  <a
    class="blog-item"
    :class="{ external: externalLink }"
    :href="link"
    :target="externalLink ? '_blank' : undefined"
    :rel="externalLink ? 'noopener noreferrer' : undefined"
  >
    <i v-show="!!pin" class="pin" />
    <p class="title mobile-visible">
      {{ title }}
    </p>
    <div class="info-container">
      <div class="info-part">
        <p class="title pc-visible">
          <span>{{ title }}</span>
        </p>
        <p v-show="!descriptionHTML && !!description" class="description">
          {{ description }}
        </p>
        <template v-if="descriptionHTML">
          <div class="description-html" v-html="descriptionHTML" />
        </template>
        <div class="badge-list pc-visible">
          <span v-show="author" class="split">{{ author }}</span>
          <span class="split">{{ showTime }}</span>
          <span v-if="tag?.length" class="split">{{ tag?.join(' · ') }}</span>
        </div>
      </div>
      <div v-show="cover" class="cover-img" :style="`background-image: url(${resultCover});`" />
    </div>
    <div class="badge-list mobile-visible">
      <span v-show="author" class="split">{{ author }}</span>
      <span class="split">{{ showTime }}</span>
      <span v-if="tag?.length" class="split">{{ tag?.join(' · ') }}</span>
    </div>
  </a>
</template>

<style lang="scss" scoped>
.blog-item .pin {
  position: absolute;
  overflow: hidden;
  width: 30px;
  height: 30px;
  top: -4px;
  left: -4px;
  opacity: 0.5;
}

.blog-item:hover .pin {
  opacity: 1;
}

.blog-item .pin::before {
  content: '';
  position: absolute;
  width: 120%;
  height: 30px;
  background-image: linear-gradient(45deg,
      var(--blog-theme-color),
      var(--blog-theme-color));
  transform: rotate(-45deg) translateY(-20px);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.23);
}

.blog-item {
  position: relative;
  margin: 0 auto 20px;
  padding: 16px 20px;
  width: 100%;
  overflow: hidden;
  border-radius: 0.25rem;
  box-shadow: var(--box-shadow);
  box-sizing: border-box;
  border: 1px solid transparent;
  transition: border-color .2s, box-shadow .2s;
  background-color: rgba(var(--bg-gradient));
  cursor: pointer;
  display: flex;
  flex-direction: column;

  &:hover, &:focus-visible {
    border-color: color-mix(in srgb, var(--vp-c-brand-1) 48%, transparent);
    box-shadow: var(--box-shadow-hover);
  }
}

.info-container {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.external .title::after {
  display: inline-block;
  margin-inline-start: .35em;
  content: "↗";
  font-size: .85em;
  font-weight: 400;
  color: var(--vp-c-brand-1);
}
.info-part {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}

.title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
}

.description {
  color: var(--description-font-color);
  font-size: 14px;
  margin-bottom: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.description-html {
  font-size: 14px;
}

.badge-list {
  font-size: 13px;
  color: var(--badge-font-color);
  margin-top: 8px;

  .split:not(:last-child) {
    &::after {
      content: '';
      display: inline-block;
      width: 1px;
      height: 8px;
      margin: 0 10px;
      background-color: #4e5969;
    }
  }
}

.cover-img {
  width: 120px;
  height: 80px;
  margin-left: 24px;
  border-radius: 8px;
  background-repeat: no-repeat;
  background-size: contain;
  background-position: center;
}

.pc-visible {
  display: block;
}

.mobile-visible {
  display: none;
}

@media screen and (max-width: 500px) {
  .blog-item { padding: 15px 16px; }
  .cover-img {
    width: min(21vw, 88px);
    margin-left: 12px;
    height: 60px;
    background-size: contain;
    background-position: center;
  }

  .description { -webkit-line-clamp: 3; }
  .badge-list { font-size: 12px; line-height: 1.65; }
  .pc-visible {
    display: none;
  }

  .mobile-visible {
    display: block;
  }
}
</style>
