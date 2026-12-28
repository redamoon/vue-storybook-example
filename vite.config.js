import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const srcDir = fileURLToPath(new URL('./src', import.meta.url))
const scssSettingsDir = fileURLToPath(new URL('./src/assets/scss/setting', import.meta.url))

const sassAdditionalData = `@import "${scssSettingsDir}/_variable.scss";
@import "${scssSettingsDir}/_mq.scss";`

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': srcDir,
      assets: fileURLToPath(new URL('./src/assets', import.meta.url))
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData (content, filename) {
          const resourcePath = String(filename).replace(/\\/g, '/')
          if (resourcePath.includes('/assets/scss/')) {
            return content
          }
          return `${sassAdditionalData}\n${content}`
        },
        silenceDeprecations: ['legacy-js-api', 'import', 'slash-div', 'global-builtin']
      }
    },
    devSourcemap: true
  }
})
