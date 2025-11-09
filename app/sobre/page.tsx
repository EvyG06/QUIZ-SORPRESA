
export default function Sobre(){
  return (
    <article className="prose prose-invert max-w-none card">
      <h2>Sobre la app</h2>
      <p>Esta mini‑app fue creada con <strong>Next.js (App Router)</strong>, <strong>TypeScript</strong> y <strong>Tailwind CSS</strong>. Utiliza la API gratuita de <a href="https://open-meteo.com/" className="link">Open‑Meteo</a> para:</p>
      <ul>
        <li><em>Geocoding</em>: buscar ciudades y coordenadas.</li>
        <li>Pronóstico: clima actual, 3 días y temperatura por hora.</li>
      </ul>
      <p>No requiere API key. Los favoritos se almacenan en <code>localStorage</code> del navegador.</p>
    </article>
  )
}
