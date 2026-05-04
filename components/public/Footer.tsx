import Link from 'next/link'

export function Footer({ siteName = 'സരണി' }: { siteName?: string }) {
  return (
    <footer className="border-t border-slate-200 bg-white py-12 mt-12">
      <div className="mx-auto w-full px-6 sm:px-10 lg:px-[50px] grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link href="/" className="flex flex-col mb-4">
            <span className="text-2xl font-bold tracking-tight text-slate-900 leading-none">{siteName}</span>
          </Link>
          <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
            ചിന്തകൾക്ക് ചിറക് നൽകുന്ന വിദ്യാർത്ഥികളുടെ സ്വന്തം വേദി. ലേഖനങ്ങൾ, കഥകൾ, സംസ്കാരം, വിമർശനം, സമകാലിക ചിന്ത.
          </p>
        </div>
        
        <div>
          <h3 className="font-semibold text-slate-900 mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm text-slate-600">
            <li><Link href="/articles" className="hover:text-sarani-leaf">ലേഖനങ്ങൾ (Articles)</Link></li>
            <li><Link href="/issues" className="hover:text-sarani-leaf">ഇഷ്യുകൾ (Issues)</Link></li>
            <li><Link href="/categories" className="hover:text-sarani-leaf">വിഭാഗങ്ങൾ (Categories)</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-slate-900 mb-4">Connect</h3>
          <ul className="space-y-3 text-sm text-slate-600">
            <li><a href="#" className="hover:text-sarani-leaf">Facebook</a></li>
            <li><a href="#" className="hover:text-sarani-leaf">Instagram</a></li>
            <li><a href="#" className="hover:text-sarani-leaf">YouTube</a></li>
            <li><a href="/admin" className="hover:text-sarani-leaf">Admin Portal</a></li>
          </ul>
        </div>
      </div>
      
      <div className="mx-auto w-full px-6 sm:px-10 lg:px-[50px] mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} {siteName}. All rights reserved.
        </p>
        <p className="text-xs text-slate-400">
          Built for Malayalam Readers
        </p>
      </div>
    </footer>
  )
}
