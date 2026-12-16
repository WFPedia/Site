export const vite = {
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
};
