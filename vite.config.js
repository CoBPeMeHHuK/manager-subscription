import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    minify: 'esbuild',
    rollupOptions: {
      output: {
        // Продвинутый код сплитинг
        manualChunks: id => {
          // Vendor чанки для внешних библиотек
          if (id.includes('node_modules')) {
            if (id.includes('vue')) {
              return 'vue-vendor';
            }
            if (id.includes('pinia')) {
              return 'pinia-vendor';
            }
            if (id.includes('@vue')) {
              return 'vue-ecosystem';
            }
            return 'vendor';
          }

          // Чанки для внутренних модулей по архитектуре
          if (id.includes('/src/entities/')) {
            return 'entities';
          }
          if (id.includes('/src/features/')) {
            return 'features';
          }
          if (id.includes('/src/widgets/')) {
            return 'widgets';
          }
          if (id.includes('/src/shared/ui/')) {
            return 'ui-components';
          }
          if (id.includes('/src/shared/lib/')) {
            return 'utils';
          }
        },

        // Оптимизация имен файлов для кэширования
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: assetInfo => {
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];
          if (/\.(css)$/.test(assetInfo.name)) {
            return `css/[name]-[hash].${ext}`;
          }
          if (
            /\.(png|jpe?g|svg|gif|tiff|bmp|ico|webp)$/i.test(assetInfo.name)
          ) {
            return `images/[name]-[hash].${ext}`;
          }
          return `assets/[name]-[hash].${ext}`;
        },
      },

      // Настройки для tree shaking
      treeshake: {
        moduleSideEffects: false,
        propertyReadSideEffects: false,
        tryCatchDeoptimization: false,
      },
    },

    // Оптимизация размера
    chunkSizeWarningLimit: 500,
    assetsInlineLimit: 2048,
    cssCodeSplit: true,
    sourcemap: false,
  },

  // Оптимизация зависимостей для tree shaking
  optimizeDeps: {
    include: ['vue', 'pinia'],
    exclude: [],
    esbuildOptions: {
      treeShaking: true,
      target: 'es2020',
    },
  },

  // Дополнительные настройки для tree shaking
  esbuild: {
    treeShaking: true,
    target: 'es2020',
    minifyIdentifiers: true,
    minifySyntax: true,
    minifyWhitespace: true,
  },
});
