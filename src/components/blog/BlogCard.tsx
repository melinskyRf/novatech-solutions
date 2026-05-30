import { Link } from 'react-router-dom'
import type { BlogPost } from '@/data/blog'
import { formatDate } from '@/data/blog'

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-colors hover:border-cyan-500/40">
      <time dateTime={post.date} className="text-sm text-cyan-400">
        {formatDate(post.date)}
      </time>
      <h2 className="mt-3 text-xl font-semibold text-white group-hover:text-cyan-300">
        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
      </h2>
      <p className="mt-2 line-clamp-3 text-slate-400">{post.excerpt}</p>
      <p className="mt-4 text-sm text-slate-500">
        {post.author} · {post.readTime}
      </p>
      <Link
        to={`/blog/${post.slug}`}
        className="mt-4 inline-block text-sm font-medium text-cyan-400 hover:underline"
      >
        Ler artigo →
      </Link>
    </article>
  )
}
