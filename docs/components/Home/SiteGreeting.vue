<template>
  <div class="SiteGreeting">
    <div class="SiteGreeting--content">
      <div class="SiteGreeting--logo">
        <img src="https://cdn.wfpedia.com/logos/interastral.webp" alt="" fetchpriority="high" width="200" height="200" />
      </div>
      <div class="SiteGreeting--text-container">
        <h1 class="SiteGreeting--text-header">WFPedia</h1>
        <h2 class="SiteGreeting--text-ultimate">Guides & More</h2>
        <p class="SiteGreeting--text-last">The Ultimate Warframe Guides Archive</p>
      </div>
    </div>
    <Buttons />
  </div>
</template>

<script>
import Buttons from "./Buttons.vue";

export default {
  name: "SiteGreeting",
  components: {
    Buttons,
  },
};
</script>

<style scoped>
.SiteGreeting {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1em;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  position: relative;
}

.SiteGreeting--content {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  position: relative;
}

.SiteGreeting--logo {
  position: relative;
}

.SiteGreeting--logo::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.5), rgba(0, 0, 0, 0.2));
  filter: blur(75px);
  z-index: -1;
}

.SiteGreeting--logo img {
  height: 200px;
  position: relative;
  z-index: 1;
}

.SiteGreeting--text-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.SiteGreeting--text-header {
  line-height: normal;
  font-size: 80px;
  font-weight: 600;
  background-clip: text;
  background-image: repeating-linear-gradient(270deg, var(--vp-c-brand), var(--vp-c-brand-light), var(--vp-c-brand-lighter), var(--vp-c-brand-dark), var(--vp-c-brand-darker), var(--vp-c-brand-next));
  background-size: 800%;
  color: transparent;
  background-color: #bd4e9b;
  animation: rainbow 12s linear -5.4s infinite;
  padding-top: 0.1em;
  margin: 0;
}

.SiteGreeting--text-ultimate {
  color: #3c3c42;
  padding-top: 0.1em;
  padding-bottom: 0.3em;
  font-size: 72px;
  max-width: 600px;
  font-weight: 600;
  line-height: 60px;
  margin: 0;
}

.dark .SiteGreeting--text-ultimate {
  color: #ffffff;
}

.SiteGreeting--text-last {
  color: #63646a;
  font-size: 28px;
  text-align: center;
  margin: 0;
}

.dark .SiteGreeting--text-last {
  color: #97979d;
}

@media screen and (max-width: 1160px) {
  .SiteGreeting--content {
    flex-direction: column;
    align-items: center;
  }
}

@media screen and (max-width: 665px) {
  .SiteGreeting {
    gap: 0;
  }

  .SiteGreeting--text-ultimate {
    padding-top: .1em;
    line-height: 1.06;
    font-size: clamp(30px, 10vw, 48px);
    text-align: center;
  }

  .SiteGreeting--text-last {
    font-size: clamp(15px, 4.35vw, 20px);
    line-height: 1.5;
    padding-top: .4em;
  }

  .SiteGreeting--text-header {
    font-size: clamp(46px, 14vw, 60px);
  }

  .SiteGreeting--logo img {
    height: clamp(122px, 38vw, 150px);
    width: auto;
    object-fit: contain;
  }
}
</style>
