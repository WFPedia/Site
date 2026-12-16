// 主题独有配置
import { getThemeConfig } from "@sugarat/theme/node";
import { arrayReplaceAt } from "vitepress";

// 开启RSS支持（RSS配置）
// import type { Theme } from '@sugarat/theme'

// const baseUrl = 'https://sugarat.top'
// const RSS: Theme.RSSOptions = {
//   title: '粥里有勺糖',
//   baseUrl,
//   copyright: 'Copyright (c) 2018-present, 粥里有勺糖',
//   description: '你的指尖,拥有改变世界的力量（大前端相关技术分享）',
//   language: 'zh-cn',
//   image: 'https://img.cdn.sugarat.top/mdImg/MTY3NDk5NTE2NzAzMA==674995167030',
//   favicon: 'https://sugarat.top/favicon.ico',
// }

// 所有配置项，详见文档: https://theme.sugarat.top/
const blogTheme = getThemeConfig({
  // 开启RSS支持
  // RSS,

  // 搜索
  // 默认开启pagefind离线的全文搜索支持（如使用其它的可以设置为false）
  // search: false,

  // markdown 图表支持（会增加一定的构建耗时）
  // mermaid: true

  // footer: {
  //   version: true,
  //   message: "❤︎ Made with Vitepress",
  //   copyright: "Copyright © 2024-present, WFPedia",
  // },

  recommend: {
    title: "🔍 Related Articles",
    expandText: "Expand",
    collapseText: "Collapse",
    nextText: "Next Page",
    pageSize: 8,
    style: "sidebar",
    sort: "date",
    showDate: true,
    showNum: true,
    // 当没有推荐文章时的提示，设置为 false 则不展示
    empty: false,
    filter: (page) => {
      if (page.route === "/endo" || page.route.startsWith("/posts/endo/") || page.route === "/aya" || page.route.startsWith("/posts/aya/") || page.route === "/credits" || page.route.startsWith("/posts/credits/") || page.route.startsWith("/posts/index")) {
        return false;
      }
      return true;
    },
  },

  docMetaInsertSelector: "h1",
  docMetaInsertPosition: "after",

  // 主题色修改
  themeColor: "el-blue",

  // 文章默认作者
  author: "WFPedia",

  article: {
    /**
     * 是否展示文章的预计阅读时间
     */
    readingTime: true,
    /**
     * 是否隐藏文章页的封面展示
     */
    // hiddenCover: false,
    /**
     * 阅读时间分析展示位置
     */
    // readingTimePosition: "inline",
    /**
     * 自定义一系列文案标题
     */
    analyzeTitles: {
      inlineWordCount: "{{value}} words",
      inlineReadTime: "{{value}} min read time",
      wordCount: "Total words",
      readTime: "Total read time",
      author: "Author",
      publishDate: "Published on",
      lastUpdated: "Last updated on",
      tag: "Tags",
    },
  },

  home: {
    analysis: {
      articles: {
        title: ["Guides", "This Month", "This Week"],
      },
    },
  },

  hotArticle: {
    title: "🔥 Trending",
    nextText: "Next Page",
    pageSize: 8,
    empty: "Empty",
  },

  homeTags: {
    title: `🏷️ Categories`,
  },

  formatShowDate: {
    justNow: "just now",
    secondsAgo: " seconds ago",
    minutesAgo: " minutes ago",
    hoursAgo: " hours ago",
    daysAgo: " days ago",
    weeksAgo: " weeks ago",
  },

  // 友链
  friend: {
    title: `🫂 Affiliates`,
    list: [
      {
        nickname: "Warframe Endo",
        des: "Endo, Credits, and Relics",
        avatar: "https://cdn.wfpedia.com/logos/endo-logo.webp",
        url: "https://discord.gg/endo",
      },
      {
        nickname: "Warframe Aya",
        des: "Cetus Aya Farming",
        avatar: "https://cdn.wfpedia.com/logos/aya-logo.webp",
        url: "https://discord.gg/fjDrJp6nhN",
      },
      {
        nickname: "Arbitration Goons",
        des: "META Arbitration",
        avatar: "https://cdn.wfpedia.com/logos/arbi-logo.webp",
        url: "https://discord.gg/MSUrP5bsjC",
      },
      {
        nickname: "Profit-Taker Community",
        des: "Most Efficient Credit Farm",
        avatar: "https://cdn.wfpedia.com/logos/pt-logo.webp",
        url: "https://discord.gg/yskgD52NKV",
      },
      {
        nickname: "Vaulted Relic Community",
        des: "Vaulted/Valuable Relics",
        avatar: "https://cdn.wfpedia.com/logos/wf-relic.webp",
        url: "https://discord.gg/vaultedrelics",
      },
      {
        nickname: "Warframe Endurance",
        des: "Dedicated to level cap content",
        avatar: "https://cdn.wfpedia.com/logos/wf-endurance.webp",
        url: "https://discord.gg/zFHhWK3keQ",
      },
    ],
    random: true,
    limit: 3,
  },

  // 公告
  // popover: {
  //   title: "Announcement",
  //   body: [
  //     { type: "text", content: "👇 Farm Enod 👇" },
  //     {
  //       type: "image",
  //       src: "https://cdn.wfpedia.com/logos/endo-logo.webp",
  //     },
  //     {
  //       type: "text",
  //       content: "Wharmeow",
  //     },
  //     {
  //       type: "text",
  //       content: "Boo",
  //       style: "padding-top:0",
  //     },
  //   ],
  //   duration: -1,
  //   mobileMinify: false,
  // },
});

export { blogTheme };
