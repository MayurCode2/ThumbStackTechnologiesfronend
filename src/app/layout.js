import './styles.css'
import { AuthProvider } from '@/context/AuthContext'
import { Toaster } from '@/components/ui/Toaster'

export const metadata = {
  title: 'Bibliofile | Your Personal Book Manager',
  description: 'A personal space for readers to log books, reflect on habits, and rediscover favorite authors.',
  keywords: ['books', 'reading', 'book manager', 'library', 'reading tracker'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  )
}

