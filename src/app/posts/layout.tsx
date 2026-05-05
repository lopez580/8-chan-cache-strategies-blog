import { ReactNode, Suspense } from "react"
import Sidebar from "@/components/Sidebar"
import Header from "@/components/Header"

export default function PostsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen">
      <Suspense fallback={<div className="w-56 bg-gray-900" />}>
        <Sidebar />
      </Suspense>
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 bg-gray-100">
          {children}
        </main>
      </div>
    </div>
  )
}