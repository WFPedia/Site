<template>
  <section class="DocIntro">
    <SiteGreeting />
    <ServerStats />
  </section>
</template>

<script setup>
import SiteGreeting from "./SiteGreeting.vue";
import ServerStats from "./ServerStats.vue";
</script>

<style scoped>
.DocIntro {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6em 4em;
  gap: 3em;
  min-height: min(880px, calc(100svh - var(--vp-nav-height, 64px)));
}

@media (min-width: 1161px) and (max-height: 720px) {
  .DocIntro { padding-block: 3.5em; }
}
@media (max-width: 1160px) {
  .DocIntro {
    padding: 4em 1em;
    flex-direction: column;
    justify-content: center;
    gap: 4em;
  }
}
@media (max-width: 665px) {
  .DocIntro { padding-block: 2.75em; gap: 2.5em; min-height: auto; }
}
@media (max-height: 740px) and (max-width: 665px) {
  .DocIntro { padding-block: 1.75em; gap: 1.75em; }
}
</style>
