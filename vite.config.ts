import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
import { resolve } from 'path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [
      react(),
      federation({
        name: 'metaApplication',
        remotes: {
          automatedKanban: env.VITE_KANBAN_REMOTE_URL || 'http://localhost:3000/assets/remoteEntry.js'
        },
        shared: {
          react: {
            singleton: true,
            requiredVersion: '^19.0.0',
          },
          'react-dom': {
            singleton: true,
            requiredVersion: '^19.0.0',
          },
          'react-router-dom': {
            singleton: true,
            requiredVersion: '^7.8.0',
          },
          convex: {
            singleton: true,
            requiredVersion: '^1.13.0',
          },
        },
      }),
    ],
    resolve: {
      alias: {
        '@': resolve(__dirname, './src'),
      },
    },
    build: {
      modulePreload: false,
      target: 'esnext',
      minify: false,
      cssCodeSplit: false,
    },
    server: {
      port: 3000,
      cors: true,
    },
  };
});