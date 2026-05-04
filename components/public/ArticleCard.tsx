import Link from 'next/link'
import { formatDate } from '@/lib/utils/formatDate'

type ArticleCardData = {
  id: string
  title: string
  slug: string
  excerpt: string | null
  author_name: string | null
  read_time_minutes: number | null
  published_at: string | null
}

export function ArticleCard({ article }: { article: ArticleCardData }) {
  return (
    <article className="rounded-md border border-sarani-line bg-white p-5">
      <p className="text-xs font-medium uppercase tracking-wide text-sarani-gold">
        {article.published_at ? formatDate(article.published_at) : 'Draft'}
      </p>
      <h2 className="mt-3 text-xl font-semibold leading-snug text-sarani-ink">
        <Link href={`/articles/${article.slug}`}>{article.title}</Link>
      </h2>
      {article.excerpt ? <p className="mt-3 text-sm leading-6 text-slate-600">{article.excerpt}</p> : null}
      <p className="mt-5 text-xs text-slate-500">
        {article.author_name ?? 'Sarani'} · {article.read_time_minutes ?? 5} min read
      </p>
    </article>
  )
}
