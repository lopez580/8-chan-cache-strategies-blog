import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function POST(req: Request) {
  const { username, password } = await req.json()

  const usuario = await db.user.findUnique({
    where: { username },
  })

  if (!usuario || usuario.password !== password) {
    return NextResponse.json({ error: "Credenciales incorrectas" }, { status: 401 })
  }

  return NextResponse.json({ id: usuario.id, username: usuario.username })
}