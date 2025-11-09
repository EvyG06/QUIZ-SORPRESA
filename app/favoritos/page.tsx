
'use client';
import { useRouter } from "next/navigation";
import type { City } from "@/lib/openMeteo";
import { useEffect, useState } from "react";

const KEY = "favorites:cities";

export default function FavoritesPage(){
  const [items, setItems] = useState<City[]>([]);
  const router = useRouter();
  useEffect(() => {
    try{
      const arr = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      setItems(arr);
    }catch{}
  }, []);

  function remove(i: number){
    const next = items.filter((_,idx)=> idx!==i);
    setItems(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }

  if (items.length === 0) return <p className="card">Aún no tienes favoritos. Guarda ciudades desde la página principal porfa :b.</p>;

  return (
    <section className="grid gap-3">
      {items.map((c, idx) => (
        <article className="card flex items-center justify-between" key={idx}>
          <div>
            <h3 className="font-semibold">{c.name}{c.country ? `, ${c.country}` : ""}</h3>
            <p className="text-sm opacity-70">{c.latitude.toFixed(2)}, {c.longitude.toFixed(2)}</p>
          </div>
          <div className="flex gap-2">
            <button className="btn" onClick={()=> router.push(`/`)}>Ver</button>
            <button className="btn" onClick={()=> remove(idx)}>Quitar</button>
          </div>
        </article>
      ))}
    </section>
  )
}
