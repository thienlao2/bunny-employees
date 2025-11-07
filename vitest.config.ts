import { defineConfig } from 'vitest/config'
import svgr from 'vite-plugin-svgr'

export default defineConfig({
  // @ts-ignore
  plugins: [svgr()],
  base: './',
  build: {
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]',
      },
    },
  },
  resolve: {
    alias: {
      store: '/src/store/',
      assets: '/src/assets/',
      components: '/src/components/',
      types: '/src/types/',
      UI: '/src/UI/',
      utils: '/src/utils/',
      api: '/src/api/',
      provider: '/src/provider/',
      theme: '/src/theme',
    },
  },
})
