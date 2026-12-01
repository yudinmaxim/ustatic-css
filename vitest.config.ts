import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
  test: {
    environment: 'happy-dom',
    environmentOptions: {
      happyDOM: {
        settings: {
          fetch: {
            virtualServers: [
              {
                url: /http:\/\/localhost:3000\/(?:ustatic-css|global\/path|local\/path)/,
                directory: path.resolve(__dirname, 'tests/fixtures'),
              },
            ],
          },
        },
      },
    },
    include: ['src/**/*.test.ts', 'help/**/*.test.ts'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
