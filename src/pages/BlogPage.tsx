import { useMemo, useState } from 'react'
import { blogPosts } from '@/data/blog'
import { BlogCard } from '@/components/blog/BlogCard'

export function BlogPage() {
  const [sortDesc, setSortDesc] = useState(true)

  const sorted = useMemo(() => {
    return [...blogPosts].sort((a, b) => {
      const diff = new Date(b.date).getTime() - new Date(a.date).getTime()
      return sortDesc ? diff : -diff
    })
  }, [sortDesc])

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white md:text-4xl">Blog</h1>
          <p className="mt-3 max-w-xl text-slate-400">
            Artigos sobre tecnologia, cloud e transformação digital para o seu negócio.
          </p>
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-400">
          Ordenar por data
          <select
            value={sortDesc ? 'desc' : 'asc'}
            onChange={(e) => setSortDesc(e.target.value === 'desc')}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-200"
          >
            <option value="desc">Mais recentes</option>
            <option value="asc">Mais antigos</option>
          </select>
        </label>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {sorted.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  )
}
