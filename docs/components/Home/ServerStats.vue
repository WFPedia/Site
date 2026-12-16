<template>
  <div class="ServerStats">
    <StatCard v-for="stat in stats" :key="stat.description" :title="stat.title" :description="stat.description" />
  </div>
</template>

<script setup>
import StatCard from "./StatCard.vue";

const stats = [
  { title: "10+", description: "Active Guides" },
  { title: "50k+", description: "Community Members" },
  { title: "8+", description: "Affiliated Servers" },
  { title: "10+", description: "Guide Authors" },
];
</script>

<style scoped>
.ServerStats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 220px));
  justify-content: center;
  gap: 10px;
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
}

@media (max-width: 650px) {
  .ServerStats { max-width: 350px; }
}
</style>
