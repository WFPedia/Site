<script setup lang="ts">
import { withBase } from 'vitepress'
import type { Guide } from '../../.vitepress/data/guides.data'
import GuideArt from '../GuideArt.vue'

defineProps<{ guide: Guide, matches: Guide['chapters'], list: boolean }>()
</script>

<template>
  <li class="entry" :class="{ list, archive: guide.archived, recommended: guide.recommended }" :data-topic="guide.topic">
    <a class="guide" :href="guide.external ? guide.href : withBase(guide.href)"
      :target="guide.external ? '_blank' : undefined" :rel="guide.external ? 'noopener noreferrer' : undefined">
      <span class="scene" aria-hidden="true"><GuideArt :art="guide.art" /></span>
      <span class="card-light" aria-hidden="true" />
      <span class="category">
        <span v-if="guide.recommended && !list" class="card-tag featured">Recommended</span>
        <span class="card-tag">{{ guide.archived ? 'Archived' : guide.topic }}</span>
      </span>
      <h3>{{ guide.name }}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path :d="guide.external ? 'M5 19 19 5M6 5h13v13' : 'M3 12h17m-7-7 7 7-7 7'" />
        </svg>
        <span v-if="guide.external" class="visually-hidden"> (external, opens in a new tab)</span>
      </h3>
      <p class="summary">{{ guide.description }}</p>
      <p class="credit">@{{ guide.byline }}</p>
    </a>
    <div v-if="matches.length" class="chapters">
      <a v-for="match in matches" :key="match.href" :href="withBase(match.href)">{{ match.label }} →</a>
    </div>
  </li>
</template>

<style scoped>
.entry {
  --tone: #3067aa;
  position: relative;
  background: var(--wf-surface);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  transition: border-color .25s, background-color .25s;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.entry[data-topic="Missions"] { --tone: #7d48a8; }
.entry[data-topic="Bosses"] { --tone: #ac452e; }
.dark .entry { --tone: #78fadc; }
.dark .entry[data-topic="Missions"] { --tone: #ffe137; }
.dark .entry[data-topic="Bosses"] { --tone: #ff6868; }
.entry.archive { --tone: #54a3ff; }
.dark .entry.recommended { --glow: #95d5ff; }
.entry:is(:hover, :focus-within) { border-color: color-mix(in srgb, var(--glow, var(--tone)) 65%, var(--vp-c-divider)); }
.guide {
  position: relative;
  isolation: isolate;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 24px 31% 21px 26px;
  border-radius: inherit;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
}
.scene {
  position: absolute;
  top: 50%;
  right: 2.5%;
  width: 26%;
  color: var(--tone);
  transform: translateY(-50%);
  transition: transform .32s;
  pointer-events: none;
  z-index: -1;
}
.scene::before {
  content: '';
  position: absolute;
  inset: -32%;
  background: radial-gradient(ellipse, color-mix(in srgb, var(--glow, currentColor) 15%, transparent), transparent 69%);
}
.guide:hover .scene { transform: translateY(-50%) scale(1.05); }
.category {
  display: inline-flex;
  gap: 7px;
  align-items: center;
  font-size: 11px;
  letter-spacing: 1.65px;
  line-height: 16px;
  font-weight: 650;
  text-transform: uppercase;
  color: var(--tone);
}
.card-tag {
  border-radius: 50px;
  padding: 2px 9px;
  background: color-mix(in srgb, currentColor 11%, transparent);
  letter-spacing: .72px;
  font-size: 10px;
  line-height: 16px;
}
.featured { color: var(--glow, #3067aa); }
.card-light {
  position: absolute;
  top: -11px;
  right: -11px;
  width: 22px;
  height: 22px;
  background-color: var(--glow, var(--tone));
  border-radius: 50%;
  transition: transform .3s, filter .3s;
  pointer-events: none;
}
.guide:is(:hover, :focus-visible) .card-light { transform: scale(3.5); filter: blur(7px); }
.list .card-light { display: none; }
h3 { display: flex; align-items: center; gap: 7px; font-size: 23px; letter-spacing: -.5px; line-height: 1.22; font-weight: 640; margin: 11px 0 7px; text-wrap: balance; }
h3 svg { flex: none; width: 17px; height: 17px; color: var(--wf-muted); }
.guide:hover h3 svg { color: var(--tone); }
.summary { color: var(--vp-c-text-2); font-size: 14px; line-height: 1.55; margin-bottom: 17px; }
.credit { color: var(--wf-muted); font-size: 12.5px; line-height: 1.5; margin-top: auto; }
.chapters { display: flex; flex-wrap: wrap; column-gap: 18px; border-top: 1px solid var(--vp-c-divider); padding: 10px 23px; }
.chapters a { font-size: 13px; padding-block: 5px; color: var(--vp-c-brand-1); }
.chapters a:hover { text-decoration: underline; }
.list { border-width: 0 0 1px; border-radius: 0; background: transparent; }
.list .scene { display: none; }
.list .guide { display: grid; padding: 18px 0; gap: 18px; grid-template-columns: 124px 1fr 1.5fr 1fr; align-items: center; }
.list .guide > * { margin: 0; }
.list .guide h3 { font-size: 18px; letter-spacing: -.35px; }
.list .chapters { border: none; padding: 0 0 10px; }
@media (max-width: 1000px) {
  .list .guide { grid-template-columns: 110px 1fr 1.35fr; }
  .list .credit { display: none; }
  .guide { padding-left: 20px; padding-right: 33%; }
  .scene { width: 30%; }
}
@media (max-width: 680px) {
  .list .guide { display: flex; flex-direction: row; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
  .list .category { order: 2; font-size: 10px; }
  .list .summary { order: 3; width: 100%; font-size: 13px; }
  .guide { padding: 18px; }
  .scene { right: 2%; top: 50px; width: 68px; }
  .category { flex-wrap: wrap; max-width: calc(100% - 46px); }
  .card-tag { font-size: 9px; letter-spacing: .45px; padding: 1px 7px; }
  .guide h3 { font-size: clamp(18px, 5.4vw, 21px); max-width: calc(100% - 66px); margin-bottom: 18px; }
  .list .guide h3 { max-width: none; }
  .summary { margin-bottom: 12px; }
}
</style>
