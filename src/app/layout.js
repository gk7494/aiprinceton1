import './globals.css'
import Link from 'next/link'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-gray-800 text-white p-4">
          <ul className="flex space-x-4">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/aitt">AITT</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/officers">Officers</Link></li>
            <li><Link href="/past-presentations">Past Presentations</Link></li>
          </ul>
        </nav>
        {children}
      </body>
    </html>
  )
}