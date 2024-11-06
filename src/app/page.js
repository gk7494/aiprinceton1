import Image from 'next/image';
import Link from 'next/link';


export default function Home() {
  const newsItems = [/* ... your existing news items ... */];

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-[#1a1a2e] to-[#16213e]">
      {/* Hero Section with Dynamic Background */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        {/* AI-themed animated background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-[#1a1a2e]/90 to-[#16213e]/90 z-10"></div>
          <div className="absolute inset-0" 
            style={{
              backgroundImage: `
                radial-gradient(circle at 20px 20px, rgba(245, 128, 37, 0.2) 3px, transparent 0),
                radial-gradient(circle at 40px 70px, rgba(245, 128, 37, 0.15) 3px, transparent 0)
              `,
              backgroundSize: '120px 120px',
              animation: 'patternShift 20s ease infinite',
            }}>
          </div>
        </div>
        
        {/* Hero Content */}
        <div className="relative z-20 max-w-6xl mx-auto px-6 py-20">
          <h1 className="text-7xl font-bold mb-8 text-white bg-clip-text">
            AI@Princeton
          </h1>
          <p className="text-2xl text-gray-300 max-w-2xl leading-relaxed">
            Advancing artificial intelligence research and education at Princeton University
          </p>
          <div className="mt-12">
            <Link 
              href="/about"
              className="px-8 py-4 bg-princeton-orange text-white rounded-full 
                hover:bg-princeton-orange-dark transition-all transform hover:scale-105
                shadow-[0_0_20px_rgba(245,128,37,0.3)]"
            >
              Join Our Community →
            </Link>
          </div>
        </div>
      </section>

      {/* About Section with Neural Network Visual */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-30"
          style={{
            background: `
              linear-gradient(90deg, 
                transparent 24%, 
                rgba(245, 128, 37, 0.2) 25%, 
                rgba(245, 128, 37, 0.2) 26%, 
                transparent 27%
              )
            `,
            backgroundSize: '50px 50px',
          }}
        ></div>
        <div className="relative max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-white">Who We Are</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-xl text-gray-300 leading-relaxed">
                AI@Princeton is an undergraduate-led student community at Princeton University that focuses on research 
                and engineering developments in Artificial Intelligence.
              </p>
              <p className="text-xl text-gray-300 leading-relaxed">
                Our aim is to create a place to expose Princeton undergrads to the fast growing field of AI in an 
                accessible way outside of the classroom.
              </p>
              <Link 
                href="/about" 
                className="inline-block mt-6 text-princeton-orange hover:text-princeton-orange-dark
                  border-b-2 border-princeton-orange hover:border-princeton-orange-dark transition-colors"
              >
                Learn more about us →
              </Link>
            </div>
            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-2xl">
              {/* Add an AI-related image here */}
              <div className="absolute inset-0 bg-gradient-to-br from-princeton-orange/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section with Cards */}
      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-white">What We Do</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Weekly Meetings",
                description: "Students present recent developments and research in AI with refreshments provided.",
                icon: "🤝"
              },
              {
                title: "Research Discussions",
                description: "Deep dive into topics like diffusion models, semantic segmentation, and more.",
                icon: "🧠"
              },
              {
                title: "Community Events",
                description: "Social events and faculty Q&A sessions to cultivate our AI community.",
                icon: "🎯"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-8 
                hover:bg-white/10 transition-all transform hover:-translate-y-1
                border border-white/10 hover:border-princeton-orange/50">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-4 text-white">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Updates Section with Modern Cards */}
      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-white">Latest Updates</h2>
          <div className="grid gap-8">
            {newsItems.map((item, index) => (
              <article 
                key={index} 
                className="bg-white/5 backdrop-blur-sm rounded-xl p-8
                  hover:bg-white/10 transition-all border border-white/10
                  hover:border-princeton-orange/50"
              >
                <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                  <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                  <span className="text-princeton-orange px-4 py-1 rounded-full 
                    bg-princeton-orange/10 text-sm">{item.date}</span>
                </div>
                <p className="text-gray-300 mb-6 text-lg">{item.preview}</p>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">{item.author}</span>
                  <Link 
                    href={`/news/${item.slug}`}
                    className="text-princeton-orange hover:text-princeton-orange-dark
                      flex items-center gap-2 group"
                  >
                    Read Full 
                    <span className="transform transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}