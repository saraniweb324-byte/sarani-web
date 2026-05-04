import { SearchBar } from '@/components/public/SearchBar'
import { searchArticles } from '@/lib/queries/articles'
import { ArticleCard } from '@/components/public/ArticleCard'

type PageProps = {
  searchParams: Promise<{ q?: string }>
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams
  const results = q ? await searchArticles(q) : { data: [] }
  const articles = results.data || []

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-12 max-w-2xl">
        <h1 className="text-4xl font-bold text-sarani-ink">Search</h1>
        <p className="mt-3 text-slate-600">Find stories, essays, and cultural thought in Sarani.</p>
        <div className="mt-8">
          <SearchBar defaultValue={q} />
        </div>
      </div>

      {q && (
        <section>
          <h2 className="mb-8 text-xl font-semibold text-sarani-ink border-b border-slate-100 pb-4">
            {articles.length} {articles.length === 1 ? 'result' : 'results'} for "{q}"
          </h2>
          
          {articles.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard article={article} key={article.id} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-slate-300 py-20 text-center bg-slate-50">
              <p className="text-slate-500 italic">No articles found matching your search.</p>
            </div>
          )}
        </section>
      )}

      {!q && (
        <div className="rounded-lg border border-slate-100 bg-slate-50 p-12 text-center">
          <p className="text-slate-500">Enter a keyword above to search through our archive.</p>
        </div>
      )}
    </main>
  )
}
