export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
      <h1 className="text-3xl font-semibold text-sarani-ink">Admin Login</h1>
      <form className="mt-8 space-y-4 rounded-md border border-slate-200 p-5">
        <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
          Login will be connected after the admin content modules are complete.
        </p>
        <label className="block text-sm font-medium text-slate-700">
          Email
          <input className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2" disabled name="email" type="email" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Password
          <input className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2" disabled name="password" type="password" />
        </label>
        <button className="w-full rounded-md bg-slate-300 px-4 py-2 font-semibold text-slate-600" disabled type="submit">
          Sign in
        </button>
      </form>
    </main>
  )
}
