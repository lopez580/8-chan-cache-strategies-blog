import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
  const posts = await db.post.findMany({
    take: 5,
    orderBy: { creadoEn: "desc" },
    include: {
      autor: { select: { username: true } },
      board: { select: { nombre: true, slug: true } },
    },
  })

  return NextResponse.json(posts)
}

export async function POST(req: Request) {
  const body = await req.json()
  const { titulo, contenido, imagen, autorId, boardId } = body

  const post = await db.post.create({
    data: { titulo, contenido, imagen, autorId, boardId },
  })

  return NextResponse.json(post)
}