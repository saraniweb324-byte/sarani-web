import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleContent } from '@/components/public/ArticleContent'
import { getArticleBySlug } from '@/lib/queries/articles'
import { formatDate } from '@/lib/utils/formatDate'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const { data: article } = await getArticleBySlug(slug)

  if (!article) {
    return { title: 'Article Not Found' }
  }

  return {
    title: article.title,
    description: article.excerpt ?? undefined,
    openGraph: {
      title: article.title,
      description: article.excerpt ?? undefined,
      images: article.cover_image_url ? [article.cover_image_url] : undefined,
    },
  }
}

import Image from 'next/image'

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params
  const { data: article } = await getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-white pb-24">
      {/* Cover Image Section */}
      {article.cover_image_url && (
        <div className="relative w-full h-[40vh] md:h-[60vh] max-h-[600px] bg-slate-100 mb-12 md:mb-16">
          <Image
            src={article.cover_image_url}
            alt={article.title}
            fill
            priority
            className="object-cover"
          />
        </div>
      )}

      {/* Article Header */}
      <article className="mx-auto max-w-[800px] px-6 sm:px-10">
        <header className="mb-12 text-center">
          <div className="flex items-center justify-center gap-4 text-[13px] font-bold text-slate-500 uppercase tracking-widest mb-6">
            <span>{article.published_at ? formatDate(article.published_at) : 'Unpublished'}</span>
            {article.read_time_minutes > 0 && (
              <>
                <span>•</span>
                <span>{article.read_time_minutes} MIN READ</span>
              </>
            )}
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-black mb-6">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="text-xl md:text-2xl font-medium leading-relaxed text-slate-600 mb-8 max-w-3xl mx-auto">
              {article.excerpt}
            </p>
          )}

          <div className="flex items-center justify-center gap-3">
            {article.author_image_url && (
              <div className="relative w-10 h-10 rounded-full overflow-hidden">
                <Image src={article.author_image_url} alt={article.author_name || 'Author'} fill className="object-cover" />
              </div>
            )}
            <span className="text-sm font-bold text-black">{article.author_name || 'Admin'}</span>
          </div>
        </header>

        {/* Article Content */}
        <div className="prose prose-lg md:prose-xl max-w-none text-black mx-auto">
          <ArticleContent content={article.content} />
        </div>
      </article>
    </main>
  )
}
