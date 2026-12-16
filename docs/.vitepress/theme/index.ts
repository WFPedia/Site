import BlogTheme from "@sugarat/theme";
import DefaultTheme from "vitepress/theme";
import { DocVideoLink, ShareButton, DocAsideLogo } from "@theojs/lumen";
import GuideStatus from "../../components/GuideStatus.vue";
import AnalyticsChoice from "../../components/AnalyticsChoice.vue";
import { Aside_Data } from "../data/AsideData";
import { h, Component } from "vue";
import { LayoutMode, NolebaseEnhancedReadabilitiesMenu, NolebaseEnhancedReadabilitiesScreenMenu, SpotlightStyle } from "@nolebase/vitepress-plugin-enhanced-readabilities/client";

import "@nolebase/vitepress-plugin-enhanced-readabilities/client/style.css";
import type { Options } from "@nolebase/vitepress-plugin-enhanced-readabilities/client";
import { InjectionKey } from "@nolebase/vitepress-plugin-enhanced-readabilities/client";

// 自定义样式重载
import "./style.scss";

// 自定义主题色
import "./user-theme.css";

export default {
  ...BlogTheme,
  extends: DefaultTheme,
  Layout: (() => {
    const BlogLayout = BlogTheme.Layout as Component;
    return () =>
      h(BlogLayout, null, {
        "layout-bottom": () => h(AnalyticsChoice),
        "doc-before": () => h(GuideStatus),
        "aside-ads-before": () => h(DocAsideLogo as Component, { Aside_Data }),
        "aside-outline-before": () =>
          h(ShareButton as Component, {
            buttonIcon: "fas fa-share-alt",
            buttonText: "Share this page",
            copiedIcon: "fas fa-thumbs-up",
            copiedText: "Copied!",
          }),
        "nav-bar-content-after": () => h(NolebaseEnhancedReadabilitiesMenu),
        // A enhanced readabilities menu for narrower screens (usually smaller than iPad Mini)
        "nav-screen-content-after": () => h(NolebaseEnhancedReadabilitiesScreenMenu),
      });
  })(),
  enhanceApp: ({ app }) => {
    app.component("VideoLink", DocVideoLink as Component);
    app.provide(InjectionKey, {
      // Configuration...
      layoutSwitch: {
        disableAnimation: true,
        defaultMode: LayoutMode.Original,
      },
      spotlight: {
        defaultToggle: true,
        defaultStyle: SpotlightStyle.Aside,
      },
    } as Options);
  },
};
