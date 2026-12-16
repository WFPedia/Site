<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vitepress'
import { applyChoice, isLiveSite, readChoice } from '../.vitepress/theme/analytics.mjs'

const route = useRoute()
const live = ref(false)
const choice = ref<string | null>(null)
const privacy = computed(() => /^\/posts\/site\/privacy(?:\.html)?\/?$/.test(route.path))

function choose(next: 'allow' | 'decline') {
  choice.value = next
  applyChoice(next)
}

onMounted(() => {
  if (!isLiveSite()) return
  live.value = true
  choice.value = readChoice()
  if (choice.value) applyChoice(choice.value)
})
</script>

<template>
  <aside v-if="live && (!choice || privacy)" class="analytics-choice" :class="{ 'on-home': route.path === '/' }" aria-label="Analytics preferences" data-pagefind-ignore>
    <span v-if="choice" role="status">Google Analytics is {{ choice === 'allow' ? 'on' : 'off' }} for this browser.</span>
    <span v-else>Allow Google Analytics cookies to measure guide visits?</span>
    <a v-if="!privacy" href="/posts/site/privacy#google-analytics">Privacy</a>
    <div class="choices">
      <button v-if="choice !== 'decline'" type="button" @click="choose('decline')">{{ choice ? 'Turn off' : 'Decline' }}</button>
      <button v-if="choice !== 'allow'" type="button" @click="choose('allow')">{{ choice ? 'Turn on' : 'Allow' }}</button>
    </div>
  </aside>
</template>

<style scoped>
.analytics-choice {
  position: fixed;
  z-index: 29;
  inset: auto 0 max(14px, env(safe-area-inset-bottom));
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 6px 14px;
  margin: auto;
  padding: 9px 15px;
  width: fit-content;
  max-width: min(780px, calc(100% - 24px));
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-elv);
  box-shadow: 0 5px 24px #0002;
  color: var(--vp-c-text-1);
  font-size: 13px;
  line-height: 1.5;
}
.analytics-choice a { color: var(--vp-c-brand-1); text-decoration: underline; }
.choices { display: flex; gap: 8px; }
.choices button {
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  color: inherit;
  font-weight: 600;
}
.choices button:hover, .choices button:focus-visible { border-color: var(--vp-c-brand-1); }
/* Use the space above the logo on short displays. Scroll away with the intro. */
@media (min-width: 666px) and (max-height: 760px), (max-width: 665px) and (max-height: 600px) {
  .analytics-choice.on-home {
    position: absolute;
    top: calc(var(--vp-nav-height, 64px) + 4px);
    bottom: auto;
  }
}
@media (max-width: 665px) and (max-height: 600px) {
  :global(.directory-page:has(.analytics-choice.on-home) .DocIntro) { padding-top: 118px; }
}
@media (max-width: 665px) {
  .analytics-choice { max-width: min(390px, calc(100% - 24px)); text-align: center; }
  .choices button { min-height: 40px; }
}
</style>
