import { defineConfig } from "vitepress";
import { resolve, dirname } from "node:path";
import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import { blogTheme } from "./blog-theme";
import { sidebar } from "./sidebar";

const hasHistory = existsSync(resolve(".git"));
// Resolve Sugarat's shipped composables once so both custom views share its state.
const themeDir = dirname(createRequire(import.meta.url).resolve("@sugarat/theme/package.json"));

export default defineConfig({
  extends: blogTheme,

  lang: "en-US",
  title: "WFPedia",
  description: "The Ultimate Warframe Guides",

  appearance: { initialValue: "dark" },
  lastUpdated: hasHistory,
  transformPageData({ frontmatter }) {
    // A source ZIP has no commit dates. Never present its extraction date as an edit.
    if (!hasHistory && !frontmatter.date) frontmatter.date = false;
  },

  sitemap: {
    hostname: "https://wfpedia.com/",
  },

  head: [
    ["link", { rel: "icon", href: "/favicon.ico" }],
    ["link", { rel: "preconnect", href: "https://cdn.wfpedia.com" }],
  ],

  vite: {
    plugins: [{
      name: "wfpedia-collection-metadata",
      enforce: "post",
      config(config) {
        // Sugarat counts hidden chapter pages by default. Only guide entries
        // should contribute to the guide, month and week totals.
        const pages = config.vitepress?.site.themeConfig.blog?.pagesData ?? [];
        for (const { meta } of pages) {
          if (meta.hidden || !meta.guide) meta.publish = false;
          if (meta.hidden) meta.tag = [];
        }
      },
    }],
    resolve: {
      alias: [
        { find: "wf-blog-config", replacement: resolve(themeDir, "dist/composables/config/blog.mjs") },
        { find: "wf-blog-utils", replacement: resolve(themeDir, "dist/utils/client/index.mjs") },
        {
          find: "./BlogList.vue",
          replacement: resolve(process.cwd(), "docs/.vitepress/theme/BlogList.vue"),
        },
        {
          find: "./BlogItem.vue",
          replacement: resolve(process.cwd(), "docs/.vitepress/theme/BlogItem.vue"),
        },
      ],
    },
    optimizeDeps: {
      exclude: ["@nolebase/vitepress-plugin-enhanced-readabilities/client"],
    },

    ssr: {
      noExternal: [
        "@nolebase/vitepress-plugin-enhanced-readabilities",
      ],
    },

    css: {
      preprocessorOptions: {
        scss: {
          api: "modern",
        },
      },
    },
  },

  markdown: {
    image: {
      lazyLoading: true,
    },
  },

  cleanUrls: true,

  themeConfig: {
    sidebar,

    footer: {
      message: "Powered by VitePress, sugarat/theme",
      copyright: "Copyright © 2024-present, WFPedia",
    },

    outline: {
      level: [2, 3],
      label: "Contents",
    },

    returnToTopLabel: "Back to top",
    sidebarMenuLabel: "Table of Contents",
    lastUpdatedText: "Last Updated at",

    logo: "https://cdn.wfpedia.com/logos/interastral.webp",

    nav: [
      { text: "Home", link: "/" },
      { text: "Guide Collection", link: "/blog-home/" },
      {
        text: "About",
        items: [
          { text: "Contact Us", link: "/posts/site/contact" },
          { text: "Communities", link: "/community" },
          { text: "Privacy Policy", link: "/posts/site/privacy" },
        ],
      },
    ],

    socialLinks: [
      {
        icon: "discord",
        link: "https://discord.gg/endo",
      },
    ],
  },
});
