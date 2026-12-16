<template>
  <div class="SiteGreeting-buttons">
    <div class="SiteGreeting-buttons--container SiteGreeting-buttons--container-animated">
      <a class="SiteGreeting-buttons--button" href="/blog-home/"> Explore </a>
    </div>
    <div class="SiteGreeting-buttons--wrapper-regular">
      <div class="SiteGreeting-buttons--container SiteGreeting-buttons--container-regular">
        <a class="SiteGreeting-buttons--button" href="/posts/site/contact"> Join us </a>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Buttons",
};
</script>

<style>
:root {
  --offset: 1.6px;
}

.SiteGreeting-buttons {
  margin-top: 1em;
  padding-top: 10px;
  display: flex;
  gap: 1em;
  align-items: center;
  justify-content: center;
  flex-wrap: nowrap;
}

.SiteGreeting-buttons--container {
  position: relative;
  height: 48px;
  width: 144px;
  background: #f6f6f7;
  border-radius: 12px;
  transition: transform 0.2s ease-in-out, background-color 0.2s ease-in-out;
  display: flex;
  justify-content: center;
  align-items: center;
}

.dark .SiteGreeting-buttons--container {
  background-color: #09090b;
}

.SiteGreeting-buttons--button {
  width: 100%;
  height: 100%;
  color: #09090b;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5em;
  text-decoration: none;
  /* Ensure links don't have underline */
  background: none;
  cursor: pointer;
  font-size: 16px;
}

.dark .SiteGreeting-buttons--button {
  color: #ffffff;
}

.SiteGreeting-buttons--wrapper-regular {
  display: flex;
  gap: 1em;
}

.SiteGreeting-buttons--container-regular {
  border: none;
}

.dark .SiteGreeting-buttons--container-regular {
  border: 1px solid #3f3f46;
}

.SiteGreeting-buttons--container:hover {
  background-color: #d6d6d7;
  transform: scale(1.02);
}

.dark .SiteGreeting-buttons--container:hover {
  background-color: #27272a;
}

.SiteGreeting-buttons--container-regular:hover {
  border: 1px solid #27272a;
}

.SiteGreeting-buttons--container-animated {
  position: relative;
  overflow: hidden;
  width: 144px;
  height: 48px;
}

.SiteGreeting-buttons--container-animated::before {
  content: "";
  background: conic-gradient(#dee5e95c 0deg, #4b636d72 90deg, #203a43a4 270deg, #09090bb9 330deg);
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  aspect-ratio: 1;
  width: calc(100%);
  animation: rotate 2s linear infinite;
}

.dark .SiteGreeting-buttons--container-animated::before {
  background: conic-gradient(#ffffffdf 0deg, #ffaeb4 90deg, #00a8c7 270deg, #ffc2ef 330deg);
}

/* Overlay */
.SiteGreeting-buttons--container-animated::after {
  content: "";
  background: inherit;
  border-radius: inherit;
  position: absolute;
  inset: var(--offset);
  height: calc(100% - 2 * var(--offset));
  width: calc(100% - 2 * var(--offset));
}

.SiteGreeting-buttons--container-animated a {
  width: 100%;
  font-weight: 750;
  border: none;
  background: transparent;
  color: #3c3c42;
  position: absolute;
  inset: 0;
  z-index: 10;
}

@keyframes rotate {
  from {
    transform: translate(-50%, -50%) scale(1.4) rotate(0deg);
  }

  to {
    transform: translate(-50%, -50%) scale(1.4) rotate(360deg);
  }
}

@media screen and (max-width: 650px) {
  .SiteGreeting-buttons--container {
    width: min(120px, 37vw);
    height: 44px;
  }

  .SiteGreeting-buttons--button {
    font-size: 14px;
  }

  .SiteGreeting-buttons--container-animated {
    width: min(120px, 37vw);
    height: 44px;
  }
}
</style>
