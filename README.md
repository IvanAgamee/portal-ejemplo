# Portal Vehicular — Innowave

Portal para consultar información de tenencia/refrendo vehicular por estado en México. Incluye:

- **Home** (`/`): grid con los 32 estados; cada uno redirige al portal oficial correspondiente, o abre un modal con varias opciones cuando el estado lo requiere (ej. Estado de México). **Esta es la única sección visible para el cliente final actualmente.**
- **Consulta** (`/consulta`): formulario de búsqueda por placa que detecta el estado automáticamente y consulta en tiempo real contra los portales estatales que exponen una integración propia (Campeche, Chiapas, Chihuahua, Jalisco, Michoacán, Nayarit, Oaxaca, Puebla, Quintana Roo, Tlaxcala, Zacatecas).

> **Nota** el módulo de Consulta (página `src/pages/Consulta.vue` y las funciones internas en `api/`) ya está implementado y funcional, pero la ruta `/consulta` está **comentada** en `src/router/index.js` mientras se termina de integrar/validar todos los estados. El cliente final por ahora solo ve Home.  

## Stack

Vue 3 + Vite en el frontend. Las integraciones por estado viven como funciones serverless de Vercel en `api/` (activas y funcionales aunque la ruta que las consume esté deshabilitada temporalmente, ver nota arriba).

## Desarrollo local

```bash
npm install
npm run dev
```

Otros comandos:

```bash
npm run build     # compila para producción
npm run preview   # sirve el build de producción localmente
```

## API (`api/`)

Cada estado con integración propia tiene su lógica de scraping/consumo en `api/_lib/<estado>.js`. Todas se sirven a través de un único dispatcher dinámico (`api/[estado].js`) que enruta `/api/<estado>` al handler correspondiente  

## Deploy

El proyecto actualmente se despliega en Vercel. Con el CLI instalado como dependencia de desarrollo:

```bash
npx vercel login
npx vercel link
npx vercel --prod
```

`vercel.json` define el rewrite que sirve el SPA (`index.html`) para cualquier ruta que no sea `/api/*`.
