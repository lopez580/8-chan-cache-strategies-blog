import { getPostsRevalidados } from "@/lib/posts"
import PostCard from "@/components/PostCard"
import CreatePostForm from "@/components/CreatePostForm"
import { db } from "@/lib/db"
import type { Post, User, Board } from ".prisma/client"

type PostConRelaciones = Post & {
  autor: Pick<User, "username">
  board: Pick<Board, "nombre" | "slug">
}



export default async function RevalidatePage({
  searchParams,
}: {
  searchParams: Promise<{ board?: string }>
}) {
  const { board } = await searchParams
  const slug = board ?? "random"
  const boardData = await db.board.findUnique({ where: { slug } })
  const posts = await getPostsRevalidados(slug)

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-4 px-3 py-1 bg-yellow-100 text-yellow-700 text-xs rounded w-fit font-mono">
        revalidate — se actualiza cada 60s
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