import './globals.css'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import { ThemeProvider } from 'next-themes'

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-black min-h-screen flex flex-col">
        <ThemeProvider attribute="class">
          <Navigation />
          {/* Main content wrapper */}
          <div className="pt-16 flex-grow">
            {children}
          </div>
          {/* Footer will always be at the bottom */}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}