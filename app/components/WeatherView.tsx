
'use client';
import { useEffect, useState } from "react";
import type { City } from "@/lib/openMeteo";
import { getForecast, Forecast } from "@/lib/openMeteo";
import { codeToText } from "@/lib/weatherCodes";

function useLocalFavorites(){
  const KEY = "favorites:cities";
  const read = (): City[] => {
    if (typeof window === 'undefined') return [];
    try { return JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch { return []; }
  };
  const [items, setItems] = useState<City[]>(read());
  const save = (arr: City[]) => {
    setItems(arr);
    if (typeof window !== 'undefined') localStorage.setItem(KEY, JSON.stringify(arr));
  };
  return {
    items,
    add: (c: City) => {
      const exists = items.some(i => i.name===c.name && i.latitude===c.latitude && i.longitude===c.longitude);
      if (!exists) save([c, ...items].slice(0,50));
    },
    remove: (c: City) => save(items.filter(i => !(i.name===c.name && i.latitude===c.latitude && i.longitude===c.longitude))),
    has: (c: City) => items.some(i => i.name===c.name && i.latitude===c.latitude && i.longitude===c.longitude)
  };
}

export default function WeatherView({ city }: { city: City | null }){
  const [data, setData] = useState<Forecast | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fav = useLocalFavorites();

  useEffect(() => {
    if (!city) return;
    setLoading(true); setError(null);
    getForecast(city.latitude, city.longitude)
      .then(setData)
      .catch(()=> setError("No se pudo obtener el pronóstico"))
      .finally(()=> setLoading(false));
  }, [city?.latitude, city?.longitude]);

  if (!city) return <p>Busca y selecciona la ciudad que quieras para ver el clima. </p>;
  if (loading) return <p role="status">Cargando…</p>;
  if (error) return <p role="alert" className="text-red-400">{error}</p>;
  if (!data) return null;

  const current = data.current;
  const dDaily = data.daily;
  const tz = data.timezone;

  return (
    <section className="space-y-4">
      <header className="flex flex-wrap items-center gap-3">
        <h2 className="text-xl font-semibold">
          {city.name}{city.country ? `, ${city.country}` : ""}
        </h2>
        <button
          className="btn"
          onClick={() => fav.has(city) ? fav.remove(city) : fav.add(city)}
          aria-pressed={fav.has(city)}
        >
          {fav.has(city) ? "★ En favoritos" : "☆ Agregar a favoritos"}
        </button>
      </header>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-semibold mb-2">Clima actual...</h3>
          <p className="text-4xl font-bold">{Math.round(current.temperature_2m)}°C</p>
          <p className="text-sm opacity-80">{codeToText(current.weather_code)}</p>
          {typeof current.relative_humidity_2m === 'number' && (
            <p className="text-sm opacity-80">Humedad: {current.relative_humidity_2m}%</p>
          )}
          <p className="text-xs mt-2 opacity-60">Zona horaria: {tz}</p>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-2">Pronóstico 3 días</h3>
          <ul className="space-y-2">
            {dDaily.time.map((day, idx) => (
              <li key={day} className="flex justify-between">
                <span>{new Date(day).toLocaleDateString(undefined, { weekday:'short', month:'short', day:'numeric' })}</span>
                <span className="opacity-80">{codeToText(dDaily.weather_code[idx])}</span>
                <span className="tabular-nums">{Math.round(dDaily.temperature_2m_min[idx])}° / {Math.round(dDaily.temperature_2m_max[idx])}°</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold mb-3">Temperatura por hora (próximas 24h)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left opacity-80">
              <tr><th className="py-1 pr-2">Hora</th><th className="py-1">Temp °C</th></tr>
            </thead>
            <tbody>
              {data.hourly.time.slice(0,24).map((t, i) => (
                <tr key={t} className="border-t border-zinc-800">
                  <td className="py-1 pr-2">{new Date(t).toLocaleTimeString(undefined, { hour: '2-digit', minute:'2-digit' })}</td>
                  <td className="py-1">{Math.round(data.hourly.temperature_2m[i])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
