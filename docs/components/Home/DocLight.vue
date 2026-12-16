<template>
  <div v-for="i in 7" :key="i" :class="`tmp tmp${i}`"></div>
</template>

<script setup lang="ts">
// No changes needed in the script section
</script>

<style scoped>
.tmp {
  z-index: 9999;
  position: absolute;
  filter: blur(50px);
  background-color: rgba(158, 210, 255, 0.305);
  pointer-events: none;
  transform-origin: top left;
  top: -5%;
  left: 0%;
  border-radius: 100px;
  width: 630px;
  height: 70px;
}

.tmp1 {
  transform: rotate(30deg);
}
.tmp2 {
  transform: rotate(35deg);
}
.tmp3 {
  transform: rotate(40deg);
}
.tmp4 {
  transform: rotate(45deg);
}
.tmp5 {
  transform: rotate(50deg);
}
.tmp6 {
  transform: rotate(55deg);
}
.tmp7 {
  transform: rotate(60deg);
}
</style>
