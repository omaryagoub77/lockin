import { existsSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const windowsFile = 'Lockin-Setup-x64.exe';
const hasWindowsInstaller = existsSync(new URL('./public/downloads/' + windowsFile, import.meta.url));

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/lockin/' : '/',
  define: {
    __WINDOWS_FILE__: JSON.stringify(hasWindowsInstaller ? windowsFile : null),
  },
  assetsInclude: ['**/*.apk'],
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
  },
}));
