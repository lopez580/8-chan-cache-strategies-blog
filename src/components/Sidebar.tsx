"use client"

import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"

const BOARDS = [
  { nombre: "Tecnología", slug: "tecnologia" },
  { nombre: "Deportes", slug: "deportes" },
  { nombre: "Música", slug: "musica" },
  { nombre: "Random", slug: "random" },
]

const ESTRATEGIAS = [
  { label: "force-cache", slug: "force-cache", color: "text-blue-400" },
  { label: "revalidate", slug: "revalidate", color: "text-yellow-400" },
  { label: "no-store", slug: "no-store", color: "text-green-400" },
]

export default function Sidebar() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const boardActivo = searchParams.get("board") ?? "random"
  const estrategiaActiva = pathname.split("/")[2]

  return (
    <aside className="w-56 bg-gray-900 text-white flex flex-col p-4 gap-6">
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">TEMAS</p>
        <div className="flex flex-col gap-1">
          {BOARDS.map((board) => (
            <Link
              key={board.slug}
              href={`/posts/${estrategiaActiva ?? "no-store"}?board=${board.slug}`}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                boardActivo === board.slug
                  ? "bg-gray-700 text-white font-semibold"
                  : "text-gray-400 hover:text-white hover:bg-gray-800"
              }`}
            >
              {board.nombre}
            </Link>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">METODO</p>
        <div className="flex flex-col gap-1">
          {ESTRATEGIAS.map((e) => (
            <Link
              key={e.slug}
              href={`/posts/${e.slug}?board=${boardActivo}`}
              className={`px-3 py-1.5 rounded text-sm font-mono transition-colors ${
                estrategiaActiva === e.slug
                  ? "bg-gray-700 " + e.color + " font-semibold"
                  : "text-gray-500 hover:text-white hover:bg-gray-800"
              }`}
            >
              {e.label}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  )
}