import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = {
    about: {
      title: 'About',
      links: [
        { name: 'About Us', href: '/about' },
        // { name: 'Who We Are', href: '/about' },
        // { name: 'What We Do', href: '/about#what-we-do' },
        { name: 'Officers', href: '/officers' },
        // { name: 'Faculty Involvement', href: '/about#faculty' },
      ]
    },
    resources: {
      title: 'Resources',
      links: [
        // { name: 'Past Presentations', href: '/presentations' },
        { name: 'AI Tiger Trek', href: '/aitt' },
        // { name: 'Join Listserv', href: '#' },
      ]
    },
    connect: {
      title: 'Connect',
      links: [
        { name: 'Email Us', href: 'mailto:kw6487@princeton.edu' },
        // { 
        //   name: 'Twitter', 
        //   href: 'https://twitter.com/ai_princeton',
        //   icon: (
        //     <svg className="w-5 h-5 inline-block mr-2" fill="currentColor" viewBox="0 0 24 24">
        //       <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        //     </svg>
        //   )
        // },
        // { 
        //   name: 'Instagram', 
        //   href: 'https://instagram.com/ai_princeton',
        //   icon: (
        //     <svg className="w-5 h-5 inline-block mr-2" fill="currentColor" viewBox="0 0 24 24">
        //       <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        //     </svg>
        //   )
        // },
      ]
    }
  };

  return (
    <footer className="relative overflow-hidden">
      {/* Enhanced Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#1a1a2e] to-[#16213e] dark:from-white dark:via-gray-100 dark:to-gray-200">
        {/* Radial Gradient Overlay - Increased opacity */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,#F58025_0%,transparent_35%)] opacity-20 dark:opacity-10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,#F58025_0%,transparent_35%)] opacity-15 dark:opacity-5"></div>
        
        {/* Neural Network Pattern - Increased contrast */}
        <div className="absolute inset-0" 
          style={{
            backgroundImage: `
              radial-gradient(circle at 20px 20px, rgba(245, 128, 37, 0.2) 3px, transparent 0),
              radial-gradient(circle at 40px 70px, rgba(245, 128, 37, 0.15) 3px, transparent 0),
              radial-gradient(circle at 80px 120px, rgba(245, 128, 37, 0.2) 3px, transparent 0),
              radial-gradient(circle at 120px 40px, rgba(245, 128, 37, 0.15) 3px, transparent 0)
            `,
            backgroundSize: '120px 120px',
            animation: 'patternShift 20s ease infinite',
          }}
        ></div>

        {/* Enhanced Grid Lines */}
        <div className="absolute inset-0 opacity-30 dark:opacity-20"
          style={{
            background: `
              linear-gradient(90deg, 
                transparent 24%, 
                rgba(245, 128, 37, 0.2) 25%, 
                rgba(245, 128, 37, 0.2) 26%, 
                transparent 27%, 
                transparent 74%,
                rgba(245, 128, 37, 0.2) 75%,
                rgba(245, 128, 37, 0.2) 76%,
                transparent 77%
              ),
              linear-gradient(0deg, 
                transparent 24%, 
                rgba(245, 128, 37, 0.2) 25%, 
                rgba(245, 128, 37, 0.2) 26%, 
                transparent 27%, 
                transparent 74%,
                rgba(245, 128, 37, 0.2) 75%,
                rgba(245, 128, 37, 0.2) 76%,
                transparent 77%
              )
            `,
            backgroundSize: '50px 50px',
          }}
        ></div>

        {/* Diagonal Lines - Added for more depth */}
        <div className="absolute inset-0 opacity-25 dark:opacity-15"
          style={{
            background: `
              linear-gradient(45deg, 
                transparent 45%, 
                rgba(245, 128, 37, 0.3) 49%, 
                rgba(245, 128, 37, 0.3) 51%, 
                transparent 55%
              ),
              linear-gradient(-45deg, 
                transparent 45%, 
                rgba(245, 128, 37, 0.3) 49%, 
                rgba(245, 128, 37, 0.3) 51%, 
                transparent 55%
              )
            `,
            backgroundSize: '30px 30px',
          }}
        ></div>
      </div>

      {/* AI/ML Symbols with increased visibility */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 text-6xl opacity-10 blur-[2px] dark:opacity-5">⚛️</div>
        <div className="absolute top-20 right-20 text-5xl opacity-10 blur-[2px] dark:opacity-5"></div>
        <div className="absolute bottom-10 left-1/4 text-4xl opacity-10 blur-[2px] dark:opacity-5"></div>
        <div className="absolute top-1/3 right-1/3 text-5xl opacity-10 blur-[2px] dark:opacity-5"></div>
        <div className="absolute bottom-20 right-10 text-6xl opacity-10 blur-[2px] dark:opacity-5"></div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block">
              <h3 className="text-2xl font-bold text-princeton-orange mb-4">AI@Princeton</h3>
            </Link>
            <p className="text-gray-400 dark:text-gray-600 text-sm">
              Advancing artificial intelligence conversation and education at Princeton University
            </p>
          </div>

          {/* Footer Sections */}
          {Object.values(footerSections).map((section) => (
            <div key={section.title} className="col-span-1">
              <h4 className="text-lg font-semibold mb-4 text-white dark:text-gray-900">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 dark:text-gray-600 hover:text-princeton-orange transition-colors flex items-center text-sm"
                    >
                      {link.icon && link.icon}
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 dark:border-gray-300 pt-8 mt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-gray-400 dark:text-gray-600 text-sm mb-4 sm:mb-0">
              © {currentYear} AI@Princeton. All rights reserved.
            </p>
            {/* <div className="flex space-x-6">
              <a
                href="#"
                className="text-gray-400 dark:text-gray-600 hover:text-princeton-orange transition-colors text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 dark:text-gray-600 hover:text-princeton-orange transition-colors text-sm"
              >
                Terms of Service
              </a>
            </div> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;