import Link from 'next/link'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <Link className="text-lg font-semibold text-sarani-ink" href="/admin">
              Sarani Admin
            </Link>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Content management</p>
          </div>
          <div className="flex items-center gap-5 text-sm font-medium text-slate-700">
            <Link href="/admin/issues">Issues</Link>
            <Link href="/admin/articles">Articles</Link>
            <Link href="/admin/categories">Categories</Link>
            <Link href="/admin/tags">Tags</Link>
            <Link href="/admin/media">Media</Link>
            <Link href="/admin/settings">Settings</Link>
          </div>
        </nav>
      </header>
      <div className="mx-auto max-w-7xl px-6">{children}</div>
    </div>
  )
}
