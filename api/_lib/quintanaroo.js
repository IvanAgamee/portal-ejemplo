const BUSCAR = 'https://satq.qroo.gob.mx/controlvehicular/rec/buscar.php'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { placa = '', folio = '' } = req.body ?? {}

  // POST a buscar.php — PHP valida placa+folio, almacena en sesión, luego JS-redirects
  const step1 = await fetch(BUSCAR, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Referer':      'https://satq.qroo.gob.mx/controlvehicular/',
      'User-Agent':   'Mozilla/5.0',
    },
    body: new URLSearchParams({
      Placa:          placa.toUpperCase(),
      Serie_Corta:    folio,
      tipo_servicio:  'tenencia',
      opcion_prg:     'referencias',
    }).toString(),
  })

  // La cookie de sesión de PHP (CONTROLVEHICULAR_REC) es la primera cabecera Set-Cookie
  const cookieHeader = (step1.headers.get('set-cookie') ?? '').split(';')[0]
  const html1 = await step1.text()

  // Extraer el destino del redirect de JS window.location
  const m = html1.match(/window\.location\s*=\s*["']([^"']+)["']/)
  if (!m) return res.status(500).json({ error: 'Respuesta inesperada del portal' })

  if (m[1].includes('no_pasa')) {
    return res.status(200).json({ encontrado: false })
  }

  // Step 2: GET a la página de éxito con la cookie de sesión de PHP para que pueda leer el resultado almacenado
  const successUrl = new URL(m[1], BUSCAR).href
  const step2 = await fetch(successUrl, {
    headers: {
      'Cookie':     cookieHeader,
      'Referer':    BUSCAR,
      'User-Agent': 'Mozilla/5.0',
    },
  })

  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.status(200).send(await step2.text())
}
