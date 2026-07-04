import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          about: path.resolve(__dirname, 'about/index.html'),
          services: path.resolve(__dirname, 'services/index.html'),
          projects: path.resolve(__dirname, 'projects/index.html'),
          insights: path.resolve(__dirname, 'insights/index.html'),
          contact: path.resolve(__dirname, 'contact/index.html'),
          publications: path.resolve(__dirname, 'publications/index.html'),
          formations: path.resolve(__dirname, 'formations/index.html'),
          actualites: path.resolve(__dirname, 'actualites/index.html'),
        },
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
