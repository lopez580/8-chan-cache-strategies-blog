import { getPostsSinCache } from "@/lib/posts"
import PostCard from "@/components/PostCard"
import CreatePostForm from "@/components/CreatePostForm"
import { db } from "@/lib/db"
import type { Post, User, Board } from ".prisma/client"

type PostConRelaciones = Post & {
  autor: Pick<User, "username">
  board: Pick<Board, "nombre" | "slug">
}

export const dynamic = "force-dynamic"

export default async function NoStorePage({
  searchParams,
}: {
  searchParams: Promise<{ board?: string }>
}) {
  const { board } = await searchParams
  const slug = board ?? "random"
  const boardData = await db.board.findUnique({ where: { slug } })
  const posts = await getPostsSinCache(slug)

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-4 px-3 py-1 bg-green-100 text-green-700 text-xs rounded w-fit font-mono">
        no-store — siempre fresco
      </div>
      <CreatePostForm boardId={boardData?.id ?? 1} />
      <div className="flex flex-col gap-4">
        {posts.map((post: PostConRelaciones) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  )
}