
# Mini‑App del Clima — Next.js + Tailwind
>> Evelyn Gómez

>  Estoy trabajando con la API gratuita de open-Meteo. Contiene búsqueda con sugerencias (debounce ≥300ms), clima actual + pronóstico 3 días, favoritos en localStorage, menú y navegación, manejo de estados (loading/error/vacío), accesibilidad/UX y código modular.

## Requisitos
- Node 18+


## Instalación
```bash
npm install
npm run dev
# abre http://localhost:3000
```

## Estructura
```
app/
  components/
    Nav.tsx
    Search.tsx
    WeatherView.tsx
  favoritos/page.tsx
  sobre/page.tsx
  page.tsx
  globals.css
app/lib/
  openMeteo.ts
  weatherCodes.ts
docs/
  api.md
```
## Gracias! 

