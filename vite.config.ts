import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const OFFICIAL_LOGO_PATH = '/public/assets/aistudio/Screenshot_20261211_073015_PDF_Reader_-_Hi_Read_344d78a8.jpg';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'icon.svg'],
        manifest: {
          id: '/',
          name: 'Maasai Mara University Portal',
          short_name: 'MMU Portal',
          description: 'Student and Staff Portal Login interface for Maasai Mara University — Knowledge for Prosperity.',
          theme_color: '#9E1B32',
          background_color: '#FCFAF7',
          display: 'standalone',
          start_url: './',
          scope: './',
          icons: [
            {
              src: OFFICIAL_LOGO_PATH,
              sizes: '192x192 512x512',
              type: 'image/jpeg',
              purpose: 'any maskable',
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          // Also copy public/assets for PWA
          const publicAssets = path.resolve(__dirname, 'public/assets');
          const distPublicAssets = path.resolve(distDir, 'public/assets');
          if (fs.existsSync(publicAssets)) {
            fs.cpSync(publicAssets, distPublicAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
