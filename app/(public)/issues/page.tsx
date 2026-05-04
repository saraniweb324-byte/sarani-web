import Image from 'next/image'
import Link from 'next/link'
import { getPublishedIssues } from '@/lib/queries/issues'

export const metadata = {
  title: 'ലക്കങ്ങൾ | Issues - Sarani',
}

export default async function IssuesPage() {
  const { data: issues } = await getPublishedIssues()

  return (
    <main className="min-h-screen bg-slate-50 pb-24 text-black">
      <header className="border-b border-[#e7e7e7] bg-white py-12 lg:py-16">
        <div className="mx-auto w-full max-w-[1672px] px-6 sm:px-10 lg:px-[50px]">
          <h1 className="text-4xl md:text-5xl font-black text-black">ലക്കങ്ങൾ</h1>
          <p className="mt-4 text-[16px] font-medium text-[#555555]">
            സരണി മാസികയുടെ മുൻ ലക്കങ്ങൾ വായിക്കാം.
          </p>
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1672px] px-6 py-12 sm:px-10 lg:px-[50px]">
        {issues && issues.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {issues.map((issue) => (
              <Link
                href={`/issues/${issue.slug}`}
                key={issue.id}
                className="group overflow-hidden rounded-[6px] border border-[#dddddd] bg-white shadow-[0_6px_17px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)]"
              >
                <div className="relative aspect-[1.52/1] overflow-hidden bg-[#eeeeee]">
                  {issue.cover_image_url ? (
                    <Image
                      src={issue.cover_image_url}
                      alt={issue.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-3xl font-black text-[#d0d0d0]">
                      #{issue.issue_number}
                    </div>
                  )}
                </div>
                <div className="flex min-h-[82px] items-end justify-between gap-4 px-4 pb-4 pt-5">
                  <div>
                    <h3 className="text-[15px] font-bold leading-none text-black">{issue.title}</h3>
                    <p className="mt-4 text-[13px] font-bold leading-none text-[#555555]">ഇഷ്യൂ {issue.issue_number}</p>
                  </div>
                  <span className="inline-flex h-8 items-center rounded-[5px] border border-[#aeb0b2] px-4 text-[12px] font-bold text-[#222222] transition group-hover:border-black">
                    വായിക്കുക
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-[8px] border border-dashed border-[#cccccc] bg-white py-24 text-center">
            <p className="text-[16px] font-semibold text-[#777777]">ഇതുവരെ ലക്കങ്ങൾ പ്രസിദ്ധീകരിച്ചിട്ടില്ല.</p>
          </div>
        )}
      </section>
    </main>
  )
}
