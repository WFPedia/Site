<script setup lang="ts">
defineProps<{ art: string }>()
</script>

<template>
  <span class="emblem" aria-hidden="true">
    <svg class="orbit" viewBox="0 0 200 200" stroke="currentColor" stroke-width=".6" fill="none">
      <circle cx="100" cy="100" r="93" stroke-dasharray="1 4" />
      <path d="M13 100a87 87 0 0 1 153-57m21 57a87 87 0 0 1-153 57" />
      <circle cx="100" cy="100" r="69" />
      <path d="M100 3v17M100 180v17M3 100h17m160 0h17M48 48l-7-7m111 111 7 7M48 152l-7 7M152 48l7-7" />
    </svg>
    <img v-if="art.endsWith('.webp')" :src="'https://cdn.wfpedia.com/' + art" width="112"
      height="112" loading="lazy" decoding="async" alt="" :class="{ disc: art === 'logos/pt-logo.webp' || art === 'logos/Cascade-cover.webp' }" />
    <svg v-else viewBox="0 0 96 96" class="sigil" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linejoin="round">
      <g v-if="art === 'credits'" transform="rotate(-24 48 48)">
        <path fill="currentColor" fill-opacity=".19" d="M20 21H67L76 30V70L66 80H20L12 72V30Z" />
        <path d="M21 26H64L70 32V68L64 74H21L17 70V31ZM22 21V14H72L83 25V68H76" />
        <path fill="currentColor" d="M28 43L43 58L59 43V49L43 65L28 49Z" />
        <path d="M32 37L43 48L54 37" />
      </g>
      <g v-else-if="art === 'conduit'">
        <path d="M48 7L73 27L48 48L23 27ZM23 27V61L48 89L73 61V27M48 48V89" />
        <path fill="currentColor" d="M36 27L48 17L60 27L48 37Z" />
        <path d="M12 39V65L29 82M84 39V65L67 82M30 44V58L40 70M66 44V58L56 70" />
      </g>
      <g v-else-if="art === 'stela'">
        <path fill="currentColor" fill-opacity=".15" d="M48 7L64 24L75 68L48 89L21 68L32 24Z" />
        <path d="M32 24L48 37L64 24M48 37V89M48 7V24M21 68L48 58L75 68M32 24L39 61M64 24L57 61" />
      </g>
      <g v-else>
        <path fill="currentColor" fill-opacity=".2" d="M48 6L72 20V46L48 60L24 46V20ZM24 46L7 56V76L25 86L43 76V57M72 46L89 56V76L71 86L53 76V57" />
        <path d="M24 20L48 34L72 20M48 34V60M7 56L25 66L42 56M25 66V86M89 56L71 66L54 56M71 66V86" />
      </g>
    </svg>
  </span>
</template>

<style scoped>
.emblem { display: grid; place-items: center; position: relative; width: 100%; aspect-ratio: 1; }
.emblem > * { grid-area: 1 / 1; }
.orbit { width: 100%; opacity: .44; }
img, .sigil {
  width: 57%; height: auto; object-fit: contain; aspect-ratio: 1;
  filter: drop-shadow(0 7px 10px rgb(0 0 0 / .25));
}
.sigil { width: 53%; filter: drop-shadow(0 0 10px currentColor); }
.disc { border-radius: 50%; width: 60%; }
</style>
