
'use client';
import { useState } from "react";
import Search from "@/components/Search";
import WeatherView from "@/components/WeatherView";
import type { City } from "@/lib/openMeteo";

export default function Page(){
  const [city, setCity] = useState<City | null>(null);
  return (
    <div className="grid gap-4">
      <Search onSelect={setCity} />
      <WeatherView city={city} />
    </div>
  )
}
