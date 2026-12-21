import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'path';

const year = process.env.VITE_YEAR || '2027';

// Simple Vite plugin to substitute the year in the built HTML
function yearPlugin() {
  return {
    name: 'year-replace-in-html',
    closeBundle() {
      const distPath = path.resolve('dist/index.html');
      if (!existsSync(distPath)) return;
      let html = readFileSync(distPath, 'utf8');
      html = html
        .replace(/Parry Family Calendar 2027/g, `Parry Family Calendar ${year}`)
        .replace(/\/favicon-2027\.ico/g, `/favicon-${year}.ico`)
        .replace(/\/apple-touch-icon-2027\.png/g, `/apple-touch-icon-${year}.png`);
      writeFileSync(distPath, html, 'utf8');
      console.log(`HTML post-processed with year=${year}`);
    },
  };
}

export default defineConfig({
  envDir: path.resolve(__dirname, '..'),
  plugins: [react(), yearPlugin(), VitePWA({
    registerType: 'autoInstall',
    manifest: {
      name: `Parry Family Calendar ${year}`,
      short_name: 'Family Calendar',
      description: 'Share family events and schedules',
      theme_color: '#ffffff',
      background_color: '#ffffff',
      display: 'standalone',
      orientation: 'portrait',
      icons: [
        {
          src: `icons/pwa-${year}-192x192.png`,
          sizes: '192x192',
          type: 'image/png',
        },
        {
          src: `icons/pwa-${year}-512x512.png`,
          sizes: '512x512',
          type: 'image/png',
        },
        {
          src: `icons/pwa-${year}-512x512.png`,
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any maskable',
        },
      ],
    },
    workbox: {
      globPatterns: ['**/*.{js,css,html,png,svg,ico,woff,woff2,ttf,eot}'],
      maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
    },
  })],
  build: { outDir: 'dist' },
});
