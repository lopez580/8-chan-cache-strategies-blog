import { db } from "./db"
import { unstable_cache } from "next/cache"

export const getPostsForzados = unstable_cache(
  async (slug: string) => {
    return db.post.findMany({
      where: { board: { slug } },
      take: 5,
      orderBy: { creadoEn: "desc" },
      include: {
        autor: { select: { username: true } },
        board: { select: { nombre: true, slug: true } },
      },
    })
  },
  ["posts-force-cache"],
  { revalidate: false }
)

export const getPostsRevalidados = unstable_cache(
  async (slug: string) => {
    return db.post.findMany({
      where: { board: { slug } },
      take: 5,
      orderBy: { creadoEn: "desc" },
      include: {
        autor: { select: { username: true } },
        board: { select: { nombre: true, slug: true } },
      },
    })
  },
  ["posts-revalidate"],
  { revalidate: 60 }
)

export async function getPostsSinCache(slug: string) {
  return db.post.findMany({
    where: { board: { slug } },
    take: 5,
    orderBy: { creadoEn: "desc" },
    include: {
      autor: { select: { username: true } },
      board: { select: { nombre: true, slug: true } },
    },
  })
}