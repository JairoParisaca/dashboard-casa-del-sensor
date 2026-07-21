export class ErrorAplicacion extends Error {
  /**
   * Crea un error observable con código interno, estado HTTP y causa opcional.
   *
   * @param {string} mensaje Mensaje seguro para presentar o registrar.
   * @param {{ codigo?: string, estadoHttp?: number | null, causa?: unknown }} [opciones]
   * @returns {ErrorAplicacion}
   */
  constructor(mensaje, opciones = {}) {
    super(mensaje, opciones.causa ? { cause: opciones.causa } : undefined)
    this.name = 'ErrorAplicacion'
    this.codigo = opciones.codigo ?? 'ERROR_APLICACION'
    this.estadoHttp = opciones.estadoHttp ?? null
  }
}
