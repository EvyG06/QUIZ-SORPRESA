
'use client';
import { useEffect, useState } from "react";
import { City, searchCities } from "@/lib/openMeteo";

function useDebouncedValue<T>(value: T, delay = 300){
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

export default function Search({ onSelect }: { onSelect: (c: City)=>void }){
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<City[]>([]);

  const debounced = useDebouncedValue(query, 350);

  useEffect(() => {
    if (!debounced || debounced.trim().length < 2){
      setResults([]);
      return;
    }
    setLoading(true);
    setError(null);
    searchCities(debounced)
      .then(setResults)
      .catch(() => setError("No se pudo buscar ciudades"))
      .finally(() => setLoading(false));
  }, [debounced]);

  return (
    <section className="card space-y-3" aria-labelledby="lbl-busqueda">
      <div>
        <label id="lbl-busqueda" className="block text-sm mb-1">Búsqueda de ciudad</label>
        <input
          className="input"
          placeholder="Escribe una ciudad (ej. Medellín, Bogotá, Madrid)"
          value={query}
          onChange={(e)=>setQuery(e.target.value)}
          aria-autocomplete="list"
          aria-controls="sugerencias"
        />
      </div>
      {loading && <p role="status">Cargando…</p>}
      {error && <p className="text-red-400" role="alert">{error}</p>}
      {!loading && results.length === 0 && query.length >= 2 && <p>No hay resultados :/.</p>}
      {results.length > 0 && (
        <ul id="sugerencias" className="grid gap-2">
          {results.slice(0,5).map(c => (
            <li key={`${c.id ?? c.name}-${c.latitude}`}>
              <button
                className="btn w-full justify-start"
                onClick={() => onSelect(c)}
                aria-label={`Seleccionar ${c.name}`}
              >
                {c.name}, {c.admin1 ? c.admin1 + ", " : ""}{c.country} · {c.latitude.toFixed(2)}, {c.longitude.toFixed(2)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
