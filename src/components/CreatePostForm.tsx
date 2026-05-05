"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"



const EMOJIS = ["😂", "😍", "😢", "😡"]


export default function CreatePostForm({ boardId }: { boardId: number }) {
  const router = useRouter()
  const [abierto, setAbierto] = useState(false)
  const [titulo, setTitulo] = useState("")
  const [contenido, setContenido] = useState("")
  const [imagen, setImagen] = useState("")
  const [autorId, setAutorId] = useState<number>(() => {
  if (typeof window === "undefined") return 0
  const usuario = JSON.parse(localStorage.getItem("usuario") ?? "{}")
  return usuario.id ?? 0
})
  

  const agregarEmoji = (emoji: string) => {
    setContenido((prev) => prev + emoji)
  }

  const handleSubmit = async () => {
    if (!titulo || !contenido) return

    await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo, contenido, imagen, autorId, boardId }),
    })

    setTitulo("")
    setContenido("")
    setImagen("")
    setAbierto(false)
    router.refresh()
  }

  return (
    <div className="mb-6">
      <button
        onClick={() => setAbierto(!abierto)}
        className="bg-gray-900 text-white rounded px-4 py-2 text-sm hover:bg-gray-700 mb-4"
      >
        {abierto ? "✕ Cancelar" : "+ Nuevo post"}
      </button>

      {abierto && (
        <div className="bg-white rounded-lg shadow p-4 flex flex-col gap-3">
          <input
            type="text"
            placeholder="Título"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 text-sm bg-white text-gray-900"
          />
          <textarea
            placeholder="Contenido"
            value={contenido}
            onChange={(e) => setContenido(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 text-sm h-24 resize-none bg-white text-gray-900"
          />
          <div className="flex gap-2">
            {EMOJIS.map((emoji) => (
              <button
                key={emoji}
                onClick={() => agregarEmoji(emoji)}
                className="text-xl hover:scale-125 transition-transform"
              >
                {emoji}
              </button>
            ))}
          </div>
          <input
            type="text"
            placeholder="URL de imagen (opcional)"
            value={imagen}
            onChange={(e) => setImagen(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 text-sm bg-white text-gray-900"
          />
          <button
            onClick={handleSubmit}
            className="bg-gray-900 text-white rounded px-4 py-2 text-sm hover:bg-gray-700"
          >
            Publicar
          </button>
        </div>
      )}
    </div>
  )
}