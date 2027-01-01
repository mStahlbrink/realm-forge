import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function getManualChunk(id: string): string | undefined {
  if (id.startsWith('\0')) return undefined;

  const normalized = id.replace(/\\/g, '/').split('?')[0];

  // Vendor chunks
  if (
    normalized.includes('/node_modules/react/') ||
    normalized.includes('/node_modules/react-dom/') ||
    normalized.includes('/node_modules/scheduler/')
  ) {
    return 'vendor-react';
  }
  if (normalized.includes('/node_modules/lucide-react/')) {
    return 'vendor-icons';
  }

  // Heavy static data chunks (cached independently from app UI updates)
  if (/\/src\/data\/itemTooltips(?:\.[tj]sx?)?$/.test(normalized)) {
    return 'data-tooltips';
  }
  if (/\/src\/data\/stSets(?:\.[tj]sx?)?$/.test(normalized)) {
    return 'data-st-sets';
  }
  if (
    /\/src\/data\/(?:dungeons|dungeonSurvival|realmMap)(?:\.[tj]sx?)?$/.test(
      normalized,
    )
  ) {
    return 'data-dungeons';
  }
  if (/\/src\/data\/forgeRecipes(?:\.[tj]sx?)?$/.test(normalized)) {
    return 'data-forge';
  }
  if (
    /\/src\/data\/(?:tarotEnchants|enchantSimData)(?:\.[tj]sx?)?$/.test(
      normalized,
    )
  ) {
    return 'data-enchants';
  }
  if (/\/src\/data\/petsGuide(?:\.[tj]sx?)?$/.test(normalized)) {
    return 'data-pets';
  }
  if (/\/src\/data\/fameQuests(?:\/.*|\.[tj]sx?)?$/.test(normalized)) {
    return 'data-fame';
  }
  if (normalized.includes('/src/data/classes/')) {
    return 'data-classes';
  }

  return undefined;
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: getManualChunk,
      },
    },
  },
});
