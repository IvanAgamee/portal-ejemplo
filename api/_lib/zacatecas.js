import { UA_CHROME_120 } from './utils.js'

// URL base del portal tributario de Zacatecas
const BASE = 'https://portaltributario.zacatecas.gob.mx'

// Recibe placa y VIN (número de serie) desde el frontend y devuelve el JSON del portal.
// A diferencia de otros estados, Zacatecas expone una API REST directa:
// no requiere sesión previa ni tokens, solo un GET con los datos en la URL.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { placa = '', vin = '' } = req.body ?? {}

  // Construir la URL de consulta con placa y VIN codificados.
  // El tercer parámetro "false" indica que no es una consulta de pago.
  const url = `${BASE}/api/vehicular/calculoVehicular/${encodeURIComponent(placa.trim().toUpperCase())}/${encodeURIComponent(vin.trim().toUpperCase())}/false`

  const upstream = await fetch(url, {
    headers: {
      'Accept':     'application/json',
      'Referer':    `${BASE}/vehicular/presupuestoTenencia.jsp`,
      'User-Agent': UA_CHROME_120,
    },
  })

  // Reenviar el JSON al frontend conservando el status original del portal:
  // 400 significa que la placa/VIN no fueron encontrados, 200 que sí.
  const data = await upstream.json()
  res.status(upstream.status).json(data)
}
