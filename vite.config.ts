import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import legacy from '@vitejs/plugin-legacy'
import svgr from 'vite-plugin-svgr'

export default defineConfig({
  plugins: [react(), svgr(), legacy()],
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
      theme: '/src/theme',
      components: '/src/components/',
      types: '/src/types/',
      UI: '/src/UI/',
      utils: '/src/utils/',
      api: '/src/api/',
      provider: '/src/provider/',
    },
  },
  css: {
    modules: {
      localsConvention: 'camelCaseOnly',
    },
    preprocessorOptions: {
      scss: {},
    },
  },
})
