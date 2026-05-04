import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getIssueBySlug } from '@/lib/queries/issues'
import { getArticlesByIssueId } from '@/lib/queries/articles'
import { ArticleCard } from '@/components/public/ArticleCard'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const { data: issue } = await getIssueBySlug(slug)

  if (!issue) {
    return { title: 'Issue Not Found' }
  }

  return {
    title: `${issue.title} - Issue #${issue.issue_number}`,
    description: issue.description ?? undefined,
  }
}

export default async function IssueDetailPage({ params }: PageProps) {
  const { slug } = await params
  const { data: issue } = await getIssueBySlug(slug)

  if (!issue) {
    notFound()
  }

  const { data: articles } = await getArticlesByIssueId(issue.id)

  return (
    <main className="min-h-screen bg-slate-50 pb-24 text-black">
      {/* Issue Header */}
      <header className="border-b border-[#e7e7e7] bg-white py-16 lg:py-24">
        <div className="mx-auto flex w-full max-w-[1672px] flex-col items-center gap-12 px-6 md:flex-row sm:px-10 lg:px-[50px]">
          
          {/* Cover Image */}
          <div className="relative aspect-[3/4] w-full max-w-[320px] flex-shrink-0 overflow-hidden rounded-[8px] border border-[#dddddd] shadow-[0_12px_30px_rgba(0,0,0,0.15)] bg-[#f5f5f5]">
            {issue.cover_image_url ? (
              <Image alt={issue.title} className="object-cover" fill src={issue.cover_image_url} priority sizes="(max-width: 640px) 100vw, 320px" />
            ) : (
              <div className="flex h-full items-center justify-center text-5xl font-black text-[#d0d0d0]">
                #{issue.issue_number}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-[14px] font-bold uppercase tracking-widest text-[#555555] mb-4">
              ലക്കം {issue.issue_number}
            </p>
            <h1 className="text-5xl md:text-6xl font-black leading-[0.9] text-black mb-6">
              {issue.title}
            </h1>
            {issue.description && (
              <p className="text-xl md:text-2xl font-medium leading-relaxed text-[#444444] max-w-3xl">
                {issue.description}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Articles Section */}
      <section className="mx-auto w-full max-w-[1672px] px-6 py-16 sm:px-10 lg:px-[50px]">
        <h2 className="mb-10 text-3xl font-black text-black">ഈ ലക്കത്തിലെ ലേഖനങ്ങൾ</h2>
        
        {articles && articles.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {articles.map((article) => {
              const formattedDate = article.published_at 
                ? new Date(article.published_at).toLocaleDateString('ml-IN', { year: 'numeric', month: 'long', day: 'numeric' })
                : ''
              
              return (
                <div key={article.id} className="group flex flex-col gap-4">
                  <Link href={`/articles/${article.slug}`} className="relative aspect-[1.6/1] w-full overflow-hidden rounded-[6px] bg-[#eeeeee] border border-[#dddddd]">
                    {article.cover_image_url ? (
                      <Image
                        src={article.cover_image_url}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#aaaaaa]">
                        ലേഖനം
                      </div>
                    )}
                  </Link>
                  <div className="flex flex-col flex-1">
                    <Link href={`/articles/${article.slug}`}>
                      <h3 className="text-[18px] font-black leading-[1.3] text-black group-hover:underline mb-2 line-clamp-2">
                        {article.title}
                      </h3>
                    </Link>
                    {article.excerpt && (
                      <p className="text-[14px] font-medium leading-relaxed text-[#444444] line-clamp-2 mb-3">
                        {article.excerpt}
                      </p>
                    )}
                    <div className="mt-auto flex flex-col gap-1">
                      <span className="text-[13px] font-bold text-[#222222]">{article.author_name || 'Admin'}</span>
                      <span className="text-[12px] font-semibold text-[#777777]">{formattedDate}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="rounded-[8px] border border-dashed border-[#cccccc] bg-white py-24 text-center">
            <p className="text-[16px] font-semibold text-[#777777]">ഈ ലക്കത്തിൽ ഇതുവരെ ലേഖനങ്ങൾ പ്രസിദ്ധീകരിച്ചിട്ടില്ല.</p>
          </div>
        )}
      </section>
    </main>
  )
}
