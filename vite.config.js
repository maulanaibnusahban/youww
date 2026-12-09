import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { journey } from './src/data/journey.js'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'journey-metadata',
      transformIndexHtml() {
        return [
          { tag: 'title', children: `${journey.title} | ${journey.recipient.fullName}`, injectTo: 'head' },
          { tag: 'meta', attrs: { name: 'description', content: journey.description }, injectTo: 'head' },
        ]
      },
    },
  ],
})
