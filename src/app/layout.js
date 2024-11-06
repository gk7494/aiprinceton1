import './globals.css'
import Navigation from './components/Navigation'
import Footer from './components/Footer'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black min-h-screen flex flex-col">
        <Navigation />
        {/* Main content wrapper */}
        <div className="pt-16 flex-grow">
          {children}
        </div>
        {/* Footer will always be at the bottom */}
        <Footer />
      </body>
    </html>
  );
}