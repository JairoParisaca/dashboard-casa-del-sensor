export interface UsuarioAutenticado {
  id: number
  nombre: string
  apellidoPaterno: string
  apellidoMaterno: string
  usuario: string
  rol: string
  sucursalId: number
  sucursal: string
}

export interface SesionAutenticada {
  token: string
  tipo: string
  expiraEn: number
  usuario: UsuarioAutenticado
}
