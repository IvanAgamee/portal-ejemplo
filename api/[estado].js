// Dispatcher único: consolida todos los handlers por estado en una sola 
// La lógica de cada estado vive en ./_lib 
import campeche from './_lib/campeche.js'
import cdmx from './_lib/cdmx.js'
import chiapas from './_lib/chiapas.js'
import chihuahua from './_lib/chihuahua.js'
import guerrero from './_lib/guerrero.js'
import jalisco from './_lib/jalisco.js'
import michoacan from './_lib/michoacan.js'
import nayarit from './_lib/nayarit.js'
import oaxaca from './_lib/oaxaca.js'
import puebla from './_lib/puebla.js'
import quintanaroo from './_lib/quintanaroo.js'
import tlaxcala from './_lib/tlaxcala.js'
import zacatecas from './_lib/zacatecas.js'

const handlers = {
  campeche,
  cdmx,
  chiapas,
  chihuahua,
  guerrero,
  jalisco,
  michoacan,
  nayarit,
  oaxaca,
  puebla,
  quintanaroo,
  tlaxcala,
  zacatecas,
}

export default async function handler(req, res) {
  const { estado } = req.query
  const fn = handlers[estado]

  if (!fn) {
    return res.status(404).json({ error: `Estado "${estado}" no soportado` })
  }

  return fn(req, res)
}
