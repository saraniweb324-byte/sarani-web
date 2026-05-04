import { Header } from '@/components/public/Header'
import { Footer } from '@/components/public/Footer'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Header siteName="സരണി" />
      {children}
      <Footer siteName="സരണി" />
    </div>
  )
}
