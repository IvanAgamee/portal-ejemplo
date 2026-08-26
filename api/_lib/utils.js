// User-Agent compartidos entre los handlers que necesitan simular un navegador real.
export const UA_CHROME_120 = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
export const UA_CHROME_124 = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'

// Extrae las cookies de la cabecera Set-Cookie de una respuesta HTTP.
// Los portales pueden enviar varias cookies separadas por coma (sesión + balanceo);
// hay que dividirlas correctamente y quedarse solo con el par nombre=valor.
export function extractCookies(headers) {
  const raw = headers.get('set-cookie') ?? ''
  if (!raw) return ''
  return raw
    .split(/,(?=\s*[A-Za-z0-9_-]+=)/)
    .map(c => c.split(';')[0].trim())
    .join('; ')
}
