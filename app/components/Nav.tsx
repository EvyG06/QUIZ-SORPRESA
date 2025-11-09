
'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Inicio" },
  { href: "/favoritos", label: "Favoritos" },
  { href: "/sobre", label: "Sobre la app" },
];

export default function Nav(){
  const pathname = usePathname();
  return (
    <header className="border-b border-zinc-800">
      <nav className="container flex items-center gap-3 h-14">
        <span className="text-lg font-semibold">🌤️ App pro del Clima </span>
        <ul className="ml-auto flex gap-1">
          {tabs.map(t => (
            <li key={t.href}>
              <Link className={`btn ${pathname===t.href ? 'bg-zinc-800' : ''}`} href={t.href}>
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
