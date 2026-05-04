'use client'

import { Search } from 'lucide-react'

type SearchBarProps = {
  defaultValue?: string
}

export function SearchBar({ defaultValue }: SearchBarProps) {
  return (
    <form className="flex rounded-md border border-sarani-line bg-white shadow-sm focus-within:ring-2 focus-within:ring-sarani-leaf/20 focus-within:border-sarani-leaf transition-all">
      <input
        className="min-w-0 flex-1 rounded-l-md px-4 py-3 outline-none text-slate-900"
        defaultValue={defaultValue}
        name="q"
        placeholder="Search articles, authors, or topics..."
        type="search"
      />
      <button className="grid w-14 place-items-center text-sarani-leaf hover:bg-slate-50 transition-colors rounded-r-md border-l border-slate-100" type="submit">
        <Search aria-label="Search" size={20} />
      </button>
    </form>
  )
}
