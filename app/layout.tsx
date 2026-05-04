import type { Metadata } from 'next'
import { Noto_Sans_Malayalam } from 'next/font/google'
import './globals.css'

const notoSansMalayalam = Noto_Sans_Malayalam({
  subsets: ['malayalam', 'latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-noto-malayalam',
})

export const metadata: Metadata = {
  title: {
    default: 'Sarani',
    template: '%s | Sarani',
  },
  description: 'A modern Malayalam digital magazine platform.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ml">
      <body className={`${notoSansMalayalam.variable} font-sans`}>{children}</body>
    </html>
  )
}

