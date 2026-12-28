import { existsSync, readdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const videos = existsSync('public/videos') ? readdirSync('public/videos') : []

// https://vite.dev/config/
export default defineConfig(() => ({
  base: '/',
  plugins: [react()],
  // Lets the video player know which demos are hosted here, without asking the network
  define: { LOCAL_VIDEOS: JSON.stringify(videos) },
  // Bundle these into the prerender build
  ssr: { noExternal: ['lucide-react', 'framer-motion', 'react-router-dom', 'react-router'] },
  test: { include: ['tests/unit/**/*.test.js'], environment: 'node' },
}))
