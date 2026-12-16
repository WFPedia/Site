<template>
  <div class="FlashingLight" :style="{ 'background-color': `rgba(${backgroundColor}`, 'animation-delay': `${animationDelay}` }"></div>
</template>

<script setup lang="ts">
const { backgroundColor, animationDelay } = defineProps({
  backgroundColor: String,
  animationDelay: String,
});
</script>

<style>
.FlashingLight {
  position: absolute;
  width: 120px;
  height: 120px;
  pointer-events: none;
  border-radius: 50%;
  filter: blur(120px);
  animation: flash 3s ease-in-out infinite alternate;
}

@keyframes flash {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(0.2);
  }
}
</style>
