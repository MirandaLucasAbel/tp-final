// vitest.config.js

import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    // 💡 Esta línea es la que soluciona el error
    environment: 'jsdom', 
    // Puedes añadir más configuraciones aquí si lo necesitas
    globals: true, // Si quieres usar describe, test, expect globalmente sin importarlos
  },
})