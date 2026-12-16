<template>
  <section class="HomePage">
    <DocIntro />
    <CardContent />
  </section>
</template>

<script lang="ts">
import DocIntro from "./DocIntro.vue";
import CardContent from "../../components/Cards/CardContent.vue";

export default {
  name: "HomePage",
  components: {
    DocIntro,
    CardContent,
  },
};
</script>

<style scoped>
.HomePage {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 4em;
  position: relative;
}
</style>
