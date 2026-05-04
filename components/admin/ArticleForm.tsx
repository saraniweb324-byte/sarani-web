import Link from 'next/link'
import { ArticleContentField } from '@/components/admin/ArticleContentField'
import { createArticle, updateArticle } from '@/lib/actions/article.actions'

type ArticleFormArticle = {
  id: string
  issue_id: string | null
  title: string
  excerpt: string | null
  content: object | null
  cover_image_url: string | null
  author_name: string
  is_featured: boolean | null
  read_time_minutes: number | null
}

type ArticleFormIssue = {
  id: string
  title: string
  issue_number: number | null
}

type ArticleFormProps = {
  article?: ArticleFormArticle
  issues: ArticleFormIssue[]
}

export function ArticleForm({ article, issues }: ArticleFormProps) {
  const isEditing = Boolean(article)

  async function action(formData: FormData) {
    'use server'
    if (article) {
      await updateArticle(article.id, formData)
      return
    }

    await createArticle(formData)
  }

  return (
    <form action={action} className="space-y-6 rounded-md border border-slate-200 bg-white p-5">
      <div className="grid gap-5 md:grid-cols-[1fr_260px]">
        <label className="block text-sm font-medium text-slate-700">
          Title
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2"
            defaultValue={article?.title}
            name="title"
            required
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Issue
          <select
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2"
            defaultValue={article?.issue_id ?? ''}
            name="issue_id"
          >
            <option value="">No issue</option>
            {issues.map((issue) => (
              <option key={issue.id} value={issue.id}>
                {issue.issue_number ? `Issue ${issue.issue_number} - ` : ''}
                {issue.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-sm font-medium text-slate-700">
        Excerpt
        <textarea
          className="mt-2 min-h-24 w-full rounded-md border border-slate-300 px-3 py-2"
          defaultValue={article?.excerpt ?? undefined}
          maxLength={300}
          name="excerpt"
        />
      </label>

      <div className="grid gap-5 md:grid-cols-3">
        <label className="block text-sm font-medium text-slate-700">
          Author name
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2"
            defaultValue={article?.author_name ?? 'Sarani'}
            name="author_name"
            required
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Read time
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2"
            defaultValue={article?.read_time_minutes ?? undefined}
            max="120"
            min="1"
            name="read_time_minutes"
            placeholder="Auto"
            type="number"
          />
        </label>
        <label className="flex items-end gap-3 pb-2 text-sm font-medium text-slate-700">
          <input className="size-4" defaultChecked={Boolean(article?.is_featured)} name="is_featured" type="checkbox" />
          Featured article
        </label>
      </div>

      <label className="block text-sm font-medium text-slate-700">
        Cover image URL
        <input
          className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2"
          defaultValue={article?.cover_image_url ?? undefined}
          name="cover_image_url"
          type="url"
        />
      </label>

      <div>
        <div className="mb-2">
          <p className="text-sm font-medium text-slate-700">Content</p>
        </div>
        <ArticleContentField content={article?.content} />
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
        <Link className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700" href="/admin/articles">
          Cancel
        </Link>
        <button className="rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white" type="submit">
          {isEditing ? 'Save article' : 'Create article'}
        </button>
      </div>
    </form>
  )
}
