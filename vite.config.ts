import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Malik — Apprentissage islamique',
        short_name: 'Malik',
        description:
          'Coran mot-à-mot, arabe par les racines, tafsir, hadiths et douas — en français.',
        lang: 'fr',
        dir: 'ltr',
        theme_color: '#0f766e',
        background_color: '#faf8f3',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        /**
         * Le contenu pèse une quarantaine de mégaoctets (11,7 Mo de Coran,
         * 30 Mo de hadiths). Tout précacher imposerait ce téléchargement dès
         * l'installation, sur données mobiles comprises.
         *
         * On ne précache donc que la coquille de l'application. Les sourates et
         * les recueils sont mis en cache au fil de la lecture : ce qui a été
         * ouvert une fois reste disponible hors connexion.
         */
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        globIgnores: ['**/data/**'],
        navigateFallback: 'index.html',
        runtimeCaching: [
          {
            // Sourates — consultées souvent, elles ne changent jamais.
            urlPattern: /\/data\/quran\/surah-\d+\.json$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'malik-coran',
              expiration: { maxEntries: 120 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // Recueils de hadiths — volumineux, mis en cache à la demande.
            urlPattern: /\/data\/hadith\/[\w-]+\.json$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'malik-hadiths',
              expiration: { maxEntries: 10 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // Commentaires (tafsir) : réseau d'abord, cache en secours.
            urlPattern: /^https:\/\/api\.quran\.com\/api\/v4\/tafsirs\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'malik-tafsir',
              expiration: { maxEntries: 500, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // Récitations audio : mises en cache au fil de l'écoute.
            urlPattern:
              /^https:\/\/(everyayah\.com|verses\.quran\.foundation|audio\.qurancdn\.com)\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'malik-audio',
              expiration: { maxEntries: 800, maxAgeSeconds: 60 * 60 * 24 * 180 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
});
