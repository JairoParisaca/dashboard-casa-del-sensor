import { defineConfig, loadEnv } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

/**
 * Lee y valida el destino del backend usado por el proxy de desarrollo.
 *
 * @param {string} modo Modo activo de Vite.
 * @returns {string} Origen HTTP configurado mediante `VITE_API_URL`.
 * @throws {Error} Cuando la variable no existe o no contiene una URL absoluta.
 */
function obtenerDestinoApi(modo) {
  const variables = loadEnv(modo, process.cwd(), '')
  const valorConfigurado = variables.VITE_API_URL?.trim()

  if (!valorConfigurado) {
    throw new Error('La variable VITE_API_URL no está configurada.')
  }

  return new URL(valorConfigurado).origin
}

/**
 * Crea la configuración de Vite y dirige `/api` al backend definido en el entorno.
 *
 * @param {import('vite').ConfigEnv} entorno Contexto de ejecución entregado por Vite.
 * @returns {import('vite').UserConfig} Configuración del frontend y su proxy local.
 */
function crearConfiguracionVite({ mode }) {
  return {
    plugins: [svelte()],
    server: {
      proxy: {
        '/api': {
          target: obtenerDestinoApi(mode),
          changeOrigin: true,
        },
      },
    },
  }
}

export default defineConfig(crearConfiguracionVite)
