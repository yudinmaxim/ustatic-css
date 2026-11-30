import * as YAML from 'js-yaml'
import { readFileSync } from 'node:fs'

const $PREFIX = `${JSON.parse(readFileSync('./package.json', 'utf8')).prefix}-`

const colorName = (colorKey, removeDef = false) => {
  if (removeDef) {
    return colorKey.replace('-hex', '').replace('-rgb', '').replace('-def', '')
  }
  return colorKey.replace('-hex', '').replace('-rgb', '')
}

export default {
  hooks: {
    parsers: {
      'yaml-parser': {
        pattern: /\.yaml$/,
        parser: ({ contents }) => YAML.load(contents)
      }
    },
    formats: {
      'scss/prefix-variable': ({ platform }) => {
        const prefix = platform?.prefix ?? ''
        return `$prefix: "${prefix}";`
      },
      'scss/map-custom': ({ dictionary }) => {
        const allProperties = dictionary.allTokens ?? dictionary.allProperties ?? []
        const hexTokens = allProperties.filter(prop => prop.name.endsWith('-hex'))
        const rgbTokens = allProperties.filter(prop => prop.name.endsWith('-rgb'))
        const otherTokens = allProperties.filter(prop => !prop.name.endsWith('-hex') && !prop.name.endsWith('-rgb'))

        const formatTokens = (tokens, mapName, removeDef = false) => {
          return `$${mapName}: (\n` +
            tokens.map(prop => {
              if (prop.attributes?.item === 'variant') {
                return `  ${colorName(prop.attributes?.subitem, removeDef)}: token("${prop.path?.join('.')}"),`
              } else {
                return `  ${colorName(prop.path?.slice(2)?.join('-'), removeDef)}: token("${prop.path?.join('.')}"),`
              }
            }).join('\n') +
            '\n);'
        }

        return [
          formatTokens(hexTokens, 'palette-hex', true),
          formatTokens(rgbTokens, 'palette-rgb', true),
          formatTokens(otherTokens, 'palette')
        ].join('\n\n')
      }
    }
  },
  parsers: ['yaml-parser'],
  source: [
    'src/css/tokens/**/*.json',
    'src/css/tokens/**/*.yaml'
  ],
  platforms: {
    'scss-prefix': {
      prefix: $PREFIX,
      transformGroup: 'scss',
      buildPath: 'src/css/assets/tokens/',
      files: [ {
        destination: '_ustatic-prefix.scss',
        format: 'scss/prefix-variable'
      } ]
    },
    'scss-color-list': {
      transformGroup: 'scss',
      prefix: $PREFIX,
      buildPath: 'src/css/assets/tokens/',
      files: [
        {
          destination: '_ustatic-list.scss',
          format: 'scss/map-custom',
          options: {
            mapName: 'palette',
            showFileHeader: false
          },
          filter: function (token) {
            return token.filePath.indexOf('base/color') !== -1
          }
        }
      ]
    },
    css: {
      transformGroup: 'css',
      prefix: $PREFIX,
      buildPath: 'src/css/assets/tokens/',
      files: [
        {
          format: 'css/variables',
          destination: '_ustatic-vars.scss',
          options: {
            showFileHeader: false
          }
        }
      ]
    }
  }
}