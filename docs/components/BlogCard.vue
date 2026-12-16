<template>
  <div class="flex justify-center items-center gap-5 flex-wrap">
    <a v-for="b in blog" :key="b.url" :href="b.url" target="_blank" class="hover:shadow-2xl flex-col rounded-md w-full flex shadow-md dark:shadow-none hover:-translate-y-1 transition cursor-pointer">
      <img :src="b.img" :alt="b.title" class="object-cover object-center" loading="lazy" />
      <div class="flex flex-col px-5 gap-3 pb-3 mt-2">
        <h2 v-if="b.title" class="text-3xl font-semibold mt-3">{{ b.title }}</h2>
        <p class="text-sm truncate">{{ b.desc }}</p>
      </div>
    </a>
  </div>
</template>

<script setup>
defineProps({
  blog: {
    type: Array,
    required: true,
  },
});
</script>
