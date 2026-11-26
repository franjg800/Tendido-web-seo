/**
 * Datos del responsable del tratamiento. RELLENAR antes de publicar con dominio propio.
 * Si Tendido sigue siendo un proyecto personal sin ingresos, basta con nombre y correo.
 * Si hay ingresos (anuncios, patrocinios…) habrá que añadir NIF y domicilio (LSSI) en un aviso legal.
 */
export const RESPONSABLE = {
  nombre: process.env.NEXT_PUBLIC_LEGAL_NOMBRE ?? '[Nombre y apellidos del responsable]',
  correo: process.env.NEXT_PUBLIC_LEGAL_CORREO ?? '[correo de contacto]',
}
export const ACTUALIZADO = '26 de noviembre de 2026'
