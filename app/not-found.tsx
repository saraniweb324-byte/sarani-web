import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">404</p>
      <h1 className="mt-3 text-4xl font-semibold text-sarani-ink">Page not found</h1>
      <p className="mt-4 max-w-xl text-base text-slate-700">
        The page you are looking for is not available.
      </p>
      <Link className="mt-6 font-medium text-sarani-leaf underline" href="/">
        Back to home
      </Link>
    </main>
  )
}
