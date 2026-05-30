import { Link, useParams } from 'react-router-dom'
import { getPostBySlug, formatDate } from '@/data/blog'

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getPostBySlug(slug) : undefined

  if (!post) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <p className="text-6xl">404</p>
        <h1 className="mt-4 text-2xl font-bold text-white">Artigo não encontrado</h1>
        <p className="mt-2 text-slate-400">
          O artigo que procura não existe ou foi removido.
        </p>
        <Link
          to="/blog"
          className="mt-8 inline-block rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
        >
          Voltar ao blog
        </Link>
      </div>
    )
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
      <Link to="/blog" className="text-sm text-cyan-400 hover:underline">
        ← Voltar ao blog
      </Link>
      <header className="mt-8">
        <time dateTime={post.date} className="text-sm text-cyan-400">
          {formatDate(post.date)}
        </time>
        <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">{post.title}</h1>
        <p className="mt-4 text-slate-400">
          {post.author} · {post.readTime}
        </p>
      </header>
      <div className="prose prose-invert mt-10 max-w-none space-y-6">
        {post.content.map((paragraph, i) => (
          <p key={i} className="text-lg leading-relaxed text-slate-300">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  )
}
