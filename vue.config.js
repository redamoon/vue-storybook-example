const path = require('path')

const sassAdditionalData = '@import "@/assets/scss/setting/_variable.scss";\n@import "@/assets/scss/setting/_mq.scss";'

module.exports = {
  configureWebpack: {
    resolve: {
      alias: {
        '@': path.join(__dirname, '/src')
      }
    },
    // vue-loader 15 + mini-css-extract-plugin: styles are extracted correctly
    ignoreWarnings: [
      { message: /export 'default' \(imported as 'style0'\) was not found/ }
    ]
  },
  css: {
    loaderOptions: {
      css: {
        esModule: false
      },
      scss: {
        additionalData (content, loaderContext) {
          const { resourcePath } = loaderContext
          if (resourcePath.includes(`${path.sep}assets${path.sep}scss${path.sep}`)) {
            return content
          }
          return `${sassAdditionalData}\n${content}`
        },
        sassOptions: {
          quietDeps: true,
          silenceDeprecations: ['legacy-js-api', 'import', 'slash-div']
        }
      }
    },
    sourceMap: true
  }
}
