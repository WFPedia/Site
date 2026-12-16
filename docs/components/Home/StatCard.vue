<template>
  <a class="StatCard" href="/posts/site/contact" :aria-label="title + ' ' + description + ' · Join us'">
    <div class="StatCard--inner">
      <div class="StatCard--front">
        <div class="StatCard--title">{{ title }}</div>
        <div class="StatCard--description">
          {{ description }}
        </div>
      </div>
      <div class="StatCard--back">
        <div>JOIN US</div>
      </div>
    </div>
  </a>
</template>

<script setup>
defineProps({
  title: String,
  description: String,
});
</script>

<style>
.StatCard {
  width: 100%;
  min-width: 0;
  height: 130px;
  border-radius: 8px;
  perspective: 1000px;
  background-color: transparent;
}

.StatCard--inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.4s;
  transform-style: preserve-3d;
  background-color: #f6f6f7;
  border-radius: 12px;
}

.dark .StatCard--inner {
  background-color: #09090b;
  border: 1px solid #27272a;
}

.StatCard:is(:hover, :focus-visible) .StatCard--inner {
  transform: rotateY(180deg);
}

.StatCard--front,
.StatCard--back {
  width: 100%;
  height: 100%;
  position: absolute;
  -webkit-backface-visibility: hidden; /* Safari */
  backface-visibility: hidden;
  display: flex;
  gap: 0.5em;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.StatCard--title {
  font-size: 28px;
  font-weight: bold;
  color: #09090b;
}

.dark .StatCard--title {
  color: #ffffff;
}

.StatCard--description {
  color: #09090b;
  display: flex;
  gap: 0.5em;
  align-items: center;
}

.dark .StatCard--description {
  color: rgba(235, 235, 235, 0.677);
}

.StatCard--back {
  transform: rotateY(180deg);
}

@media screen and (max-width: 650px) {
  .StatCard {
    width: 100%;
    height: 100px;
    border-radius: 8px;
  }

  .StatCard--title {
    font-size: 20px;
  }

  .StatCard--description {
    font-size: clamp(12px, 3.6vw, 14px);
    text-align: center;
    line-height: 1.2;
  }
}
</style>
