import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

const SITE = process.env.SITE || 'https://dineshkumarpython.github.io';
const BASE_PATH = process.env.BASE_PATH || '';

export default defineConfig({
  site: SITE,
  base: BASE_PATH,
  output: 'static',
  integrations: [
    react(),
    tailwind({ applyBaseStyles: false }),
  ],
  build: {
    assets: '_assets',
  },
  vite: {
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom'],
          },
        },
      },
    },
  },
});
