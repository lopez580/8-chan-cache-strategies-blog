"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = async () => {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  })

  if (!res.ok) {
    setError("Usuario o contraseña incorrectos")
    return
  }

  const usuario = await res.json()
  localStorage.setItem("usuario", JSON.stringify(usuario))
  router.push("/posts/no-store")
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950">
      <div className="bg-gray-900 rounded-lg shadow p-8 flex flex-col gap-4 w-80">
        <h1 className="text-2xl font-bold text-center text-white">8chan</h1>
        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border border-gray-600 rounded px-3 py-2 text-sm bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400"
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-600 rounded px-3 py-2 text-sm bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400"
        />
        {error && <p className="text-red-400 text-xs">{error}</p>}
        <button
          onClick={handleLogin}
          className="bg-white text-gray-900 font-semibold rounded px-4 py-2 text-sm hover:bg-gray-200 transition-colors"
        >
          Entrar
        </button>
      </div>
    </div>
  )
}