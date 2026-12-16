<template>
  <div class="MainContainer">
    <div class="ContentWrapper">
      <SiteGreeting />
      <ServerStats />
    </div>
  </div>
</template>

<script setup>
import SiteGreeting from "./components/SiteGreeting.vue";
import ServerStats from "./components/ServerStats.vue";
</script>

<style scoped>
.MainContainer {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100%;
  padding: 1em;
}

.ContentWrapper {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 2em;
  width: 100%;
  max-width: 1200px;
}

@media screen and (max-width: 1160px) {
  .ContentWrapper {
    flex-direction: column;
    align-items: center;
  }
}
</style>
