// src/app/blog/[slug]/page.jsx
import { posts } from '../../../data/posts'
import Link from 'next/link'

export default async function BlogDetail({ params }) {
  // Untuk Next.js 15+, params adalah Promise
  const { slug } = await params
  
  const post = posts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <div className="text-center text-red-500 mt-10">
        <h1 className="text-2xl font-bold">Artikel tidak ditemukan!</h1>
        <Link href="/blog" className="text-blue-600 hover:underline mt-4 inline-block">
          &larr; Kembali ke Daftar Artikel
        </Link>
      </div>
    )
  }

  return (
    <article className="max-w-2xl mx-auto mt-8">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <div className="text-gray-500 mb-8 border-b pb-4">
        <div className="flex justify-between">
          <span>Oleh: <strong>{post.author}</strong></span>
          <span>Tanggal: <strong>{post.date}</strong></span>
        </div>
        <div className="mt-2">
          ID Artikel: {post.id} | Slug: {slug}
        </div>
      </div>
      <div className="prose lg:prose-xl mb-8">
        <p className="text-gray-700 leading-relaxed">{post.content}</p>
      </div>
      <Link 
        href="/blog" 
        className="text-blue-600 hover:underline inline-flex items-center"
      >
        &larr; Kembali ke Daftar Artikel
      </Link>
    </article>
  )
}