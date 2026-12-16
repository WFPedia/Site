<template>
  <main class="Body">
    <Particles class="particles" :quantity="50" />
    <div class="Body--container">
      <HomePage />
    </div>
  </main>
</template>

<script setup>
import HomePage from "./Home/HomePage.vue";
import Particles from "./Home/Particles.vue";
</script>

<style>
.Body {
  background-color: #ffffff;
  position: relative;
  display: flex;
  justify-content: center;
  overflow: hidden;
  isolation: isolate;
}
.dark .Body {
  background-color: #09090b;
}
.Body--container {
  position: relative;
  width: 100%;
  max-width: 1400px;
  display: flex;
  justify-content: center;
  z-index: 2;
}

.particles {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}
</style>
