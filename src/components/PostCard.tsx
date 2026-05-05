import type { Post, User, Board } from ".prisma/client"

type PostConRelaciones = Post & {
  autor: Pick<User, "username">
  board: Pick<Board, "nombre" | "slug">
}

export default function PostCard({ post }: { post: PostConRelaciones }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">{post.board.nombre}</span>
        <span className="text-xs text-gray-400">
          {new Date(post.creadoEn).toLocaleDateString("es-MX", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
      <h2 className="text-lg font-bold text-gray-900">{post.titulo}</h2>
      <p className="text-gray-700 text-sm">{post.contenido}</p>
      {post.imagen && (
        <img
          src={post.imagen}
          alt={post.titulo}
          className="rounded-md max-h-64 object-cover"
        />
      )}
      <span className="text-xs text-gray-500">— {post.autor.username}</span>
    </div>
  )
}