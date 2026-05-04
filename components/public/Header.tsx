'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, User, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'ഹോം', href: '/' },
  { label: 'ലേഖനങ്ങൾ', href: '/articles' },
  { label: 'ലക്കങ്ങൾ', href: '/issues' },
  { label: 'വിഭാഗങ്ങൾ', href: '/categories' },
  { label: 'എഴുത്തുകാർ', href: '/authors' },
  { label: 'ഞങ്ങളെക്കുറിച്ച്', href: '/about' },
]

export function Header({ siteName = 'സരണി' }: { siteName?: string }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <div className="mx-auto flex h-[102px] w-full items-start justify-between px-6 pt-[30px] sm:px-10 lg:px-[50px]">
        <Link href="/" className="flex shrink-0 flex-col">
          <span className="text-[46px] font-black leading-[0.7] text-black">{siteName}</span>
          <span className="mt-3 text-[11px] font-semibold leading-none text-[#242424]">
            വിദ്യാർത്ഥികളുടെ സമാന്തര മാസിക
          </span>
        </Link>

        <nav className="hidden items-start gap-7 pt-[19px] lg:flex xl:gap-[46px]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative pb-[25px] text-[15px] font-bold leading-none text-black transition hover:text-[#343434]"
            >
              {link.label}
              {(pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))) && (
                <span className="absolute bottom-0 left-0 h-[2px] w-[54px] bg-black" />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 pt-[7px] lg:flex xl:gap-6">
          <Link href="/search" className="text-black transition hover:opacity-70" aria-label="Search">
            <Search size={25} strokeWidth={2} />
          </Link>
          <div className="flex items-center gap-6 border-l border-[#dddddd] pl-6">
            <Link
              href="/admin"
              className="flex items-center gap-2 text-[14px] font-bold text-black transition hover:opacity-70"
            >
              <User size={22} strokeWidth={2} />
              <span>ലോഗിൻ</span>
            </Link>
            <Link
              href="/register"
              className="inline-flex h-11 items-center rounded-[5px] border border-[#b7b7b7] px-6 text-[14px] font-bold text-black transition hover:bg-[#f6f6f6]"
            >
              സൈൻ അപ്പ്
            </Link>
          </div>
        </div>

        <button
          className="p-2 text-black lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-[#eeeeee] bg-white lg:hidden">
          <nav className="flex flex-col gap-4 px-6 py-5 sm:px-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base font-bold text-black"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center justify-between border-t border-[#eeeeee] pt-4">
              <Link href="/search" className="flex items-center gap-2 text-sm font-bold text-black">
                <Search size={18} />
                Search
              </Link>
              <Link href="/admin" className="rounded-[5px] bg-black px-4 py-2 text-sm font-bold text-white">
                ലോഗിൻ
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
