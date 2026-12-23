const path = require('path')

const sassAdditionalData = `@import "@/assets/scss/setting/_variable.scss";
@import "@/assets/scss/setting/_mq.scss";`

module.exports = {
  stories: ['../stories/**/*.stories.@(js|jsx)'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/vue-webpack5',
    options: {}
  },
  docs: {
    autodocs: true
  },
  webpackFinal: async (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, '../src'),
      assets: path.resolve(__dirname, '../src/assets')
    }

    config.module.rules.push({
      test: /\.md$/,
      type: 'asset/source'
    })

    config.module.rules.push({
      test: /\.scss$/,
      use: [
        'style-loader',
        {
          loader: 'css-loader',
          options: { esModule: false }
        },
        {
          loader: 'sass-loader',
          options: {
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
        }
      ]
    })

    return config
  }
}
