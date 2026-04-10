import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'catalogReact',
      filename: 'remoteEntry.js',
      exposes: {
        './mount': './src/mount.tsx', 
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  preview: {
    port: 5001,
    strictPort: true,
    cors: true
  },
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});