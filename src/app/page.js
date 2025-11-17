import Image from 'next/image';
import Link from 'next/link';
import Hero from './components/Hero';

export default function Home() {
  const newsItems = [
    {
      title: "Fall 2025 Welcome Event!",
      date: "Friday, September 19, 2025",
      preview: "Meet fellow students, learn more about our upcoming initiatives, and just hang out with the AI@P community.",
      author: "📍 Frist MPR B\nAI@Princeton Team",
      slug: "club-meeting"
    },
    {
      title: "AI@Princeton Launches New Research Initiative",
      date: "March 2024",
      preview: "Exploring the frontiers of artificial intelligence with our new undergraduate research program.",
      author: "AI@Princeton Team",
      slug: "research-initiative"
    },
    {
      title: "Spring 2024 Speaker Series Announced",
      date: "February 2024",
      preview: "Join us for talks from leading AI researchers and industry professionals.",
      author: "Events Committee",
      slug: "speaker-series"
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-[#1a1a2e] to-[#16213e] dark:from-white dark:via-gray-50 dark:to-white">
      <Hero />

      {/* About Section with Neural Network Visual */}
      <section className="relative py-24 px-6 overflow-hidden">
        {/* Neural Network Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-30 dark:opacity-20"
            style={{
              background: `
                radial-gradient(circle at 20px 20px, rgba(245, 128, 37, 0.2) 3px, transparent 0),
                radial-gradient(circle at 40px 70px, rgba(245, 128, 37, 0.15) 3px, transparent 0)
              `,
              backgroundSize: '120px 120px',
              animation: 'patternShift 20s ease infinite',
            }}>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50 dark:from-white/50 dark:via-transparent dark:to-white/50" />
        </div>

        <div className="relative max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-white dark:text-gray-900">Who We Are</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* <div className="space-y-6"> */}
              <p className="text-xl text-gray-300 dark:text-gray-700 leading-relaxed">
                AI@Princeton is an undergraduate-led student group at Princeton University that focuses on research 
                and engineering developments in Artificial Intelligence.
              </p>
              <p className="text-xl text-gray-300 dark:text-gray-700 leading-relaxed">
                Our aim is to create a place to expose Princeton undergrads to the fast growing field of AI in an 
                accessible way outside of the classroom.
              </p>
              <p className="text-xl text-gray-300 dark:text-gray-700 leading-relaxed">
                This organization is open to all Princeton University students interested in supporting our organization&apos;s mission, regardless of identity, such as race, sex, ethnicity, national origin, or other protected characteristics.
              </p>
              <Link 
                href="/about" 
                className="inline-flex items-center gap-2 mt-6 text-princeton-orange hover:text-princeton-orange-dark
                  group transition-colors"
              >
                Learn more about us 
                <span className="transform transition-transform group-hover:translate-x-1">→</span>
              </Link>
            {/* </div> */}
            {/* <div className="relative h-[400px] rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/ai-research.jpg" // Add this image to your public folder
                alt="AI Research at Princeton"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-br from-princeton-orange/20 to-transparent"></div>
            </div> */}
          </div>
        </div>
      </section>

      {/* What We Do Section with Cards */}
      <section className="relative py-24 px-6">
        <div className="absolute inset-0 opacity-20 dark:opacity-10">
          <div className="absolute inset-0" 
            style={{
              background: `
                linear-gradient(45deg, 
                  transparent 45%, 
                  rgba(245, 128, 37, 0.3) 49%, 
                  rgba(245, 128, 37, 0.3) 51%, 
                  transparent 55%
                )
              `,
              backgroundSize: '30px 30px',
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-white dark:text-gray-900">What We Do</h2>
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
              <div 
                key={index} 
                className="group bg-white/5 dark:bg-white/10 backdrop-blur-sm rounded-xl p-8 
                  hover:bg-white/10 dark:hover:bg-white/20 transition-all transform hover:-translate-y-1
                  border border-white/10 dark:border-gray-200 hover:border-princeton-orange/50
                  relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-princeton-orange/0 to-princeton-orange/5 
                  opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-semibold mb-4 text-white dark:text-gray-900">{item.title}</h3>
                  <p className="text-gray-300 dark:text-gray-700">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Updates Section */}
      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-white dark:text-gray-900">Updates</h2>
          <div className="grid gap-8">
            {newsItems.map((item, index) => (
              <article 
                key={index} 
                className="group bg-white/5 dark:bg-white/10 backdrop-blur-sm rounded-xl p-8
                  hover:bg-white/10 dark:hover:bg-white/20 transition-all border border-white/10 dark:border-gray-200
                  hover:border-princeton-orange/50 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-princeton-orange/0 to-princeton-orange/5 
                  opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                    <h3 className="text-2xl font-semibold text-white dark:text-gray-900">{item.title}</h3>
                    <span className="text-princeton-orange px-4 py-1 rounded-full 
                      bg-princeton-orange/10 text-sm whitespace-nowrap">{item.date}</span>
                  </div>
                  <p className="text-gray-300 dark:text-gray-700 mb-6 text-lg whitespace-pre-line">{item.preview}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 dark:text-gray-600 whitespace-pre-line">{item.author}</span>
                    {/* <Link 
                      href={`/news/${item.slug}`}
                      className="text-princeton-orange hover:text-princeton-orange-dark
                        flex items-center gap-2 group/link"
                    >
                      Read Full 
                      <span className="transform transition-transform group-hover/link:translate-x-1">→</span>
                    </Link> */}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}