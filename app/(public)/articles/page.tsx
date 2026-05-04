import Image from 'next/image'
import Link from 'next/link'
import { getPublishedArticles } from '@/lib/queries/articles'

export const metadata = {
  title: 'ലേഖനങ്ങൾ | Articles - Sarani',
}

export default async function ArticlesPage() {
  const { data: articles } = await getPublishedArticles(24)

  return (
    <main className="min-h-screen bg-slate-50 pb-24 text-black">
      <header className="border-b border-[#e7e7e7] bg-white py-12 lg:py-16">
        <div className="mx-auto w-full max-w-[1672px] px-6 sm:px-10 lg:px-[50px]">
          <h1 className="text-4xl md:text-5xl font-black text-black">ലേഖനങ്ങൾ</h1>
          <p className="mt-4 text-[16px] font-medium text-[#555555]">
            സരണി മാസികയിൽ പ്രസിദ്ധീകരിച്ച എല്ലാ ലേഖനങ്ങളും വായിക്കാം.
          </p>
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1672px] px-6 py-12 sm:px-10 lg:px-[50px]">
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
            <p className="text-[16px] font-semibold text-[#777777]">ഇതുവരെ ലേഖനങ്ങൾ പ്രസിദ്ധീകരിച്ചിട്ടില്ല.</p>
          </div>
        )}
      </section>
    </main>
  )
}
