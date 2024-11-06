import Image from 'next/image';
import Link from 'next/link';
import Footer from './components/Footer';

export default function Home() {
  const newsItems = [
    {
      author: "Team Member 1",
      title: "Prof. Ellen Zhong Talk: Cutting Edge Research in ML x Structural Biology",
      date: "10/4/2024",
      preview: "Al@Princeton is thrilled to invite Professor Ellen Zhong to talk about her exciting current research on the intersection of ML and Structural Biology.",
      slug: "ellen-zhong-talk"
    },
    {
      author: "Team Member 2",
      title: "Method Discovered to Jailbreak GPT4 and Bypass its Filters-by our own Benjamin Lemkin &apos;26",
      date: "3/29/2024",
      preview: "Hope everybody&apos;s had a great first week back from spring break! This Friday, we&apos;re excited to announce a very cool presentation—our very own Benjamin Lemkin (26&apos;) has discovered a clever methodology to jailbreak and circumvent the safety filters of GPT4!",
      slug: "gpt4-jailbreak"
    },
    // Add other news items...
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-princeton-orange text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-6">AI@Princeton</h1>
          <p className="text-xl">Advancing artificial intelligence research and education</p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Who We Are</h2>
          <p className="text-lg mb-8">
            AI@Princeton is an undergraduate-led student community at Princeton University that focuses on research 
            and engineering developments in Artificial Intelligence. Our aim is to create a place to expose Princeton 
            undergrads to the fast growing field of AI in an accessible way outside of the classroom.
          </p>
          <Link 
            href="/about" 
            className="text-princeton-orange hover:text-princeton-orange-dark"
          >
            Learn more about us →
          </Link>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">What We Do</h2>
          <p className="text-lg mb-8">
            We host weekly meetings (with refreshments of course) where students present recent developments 
            and research in AI that they find interesting. Past topics include diffusion models, semantic 
            segmentation, deep learning applications in physics, LangChain, etc.
          </p>
          <Link 
            href="/presentations" 
            className="text-princeton-orange hover:text-princeton-orange-dark"
          >
            View past presentations →
          </Link>
        </div>
      </section>

      {/* AI Tiger Trek Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">AI Tiger Trek</h2>
          <p className="text-lg mb-8">
            Princeton&apos;s AI TigerTrek is a collaboration between AI@Princeton and the Princeton 
            Entrepreneurship Club to bring interested Princeton students to meet and talk to leaders 
            in artificial intelligence.
          </p>
          <Link 
            href="/aitt" 
            className="text-princeton-orange hover:text-princeton-orange-dark"
          >
            Learn more about AITT →
          </Link>
        </div>
      </section>

      {/* Latest Updates Section */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Latest Updates</h2>
          <div className="grid gap-8">
            {newsItems.map((item, index) => (
              <article 
                key={index} 
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <span className="text-gray-500">{item.date}</span>
                </div>
                <p className="text-gray-700 mb-4">{item.preview}</p>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">{item.author}</span>
                  <Link 
                    href={`/news/${item.slug}`}
                    className="text-princeton-orange hover:text-princeton-orange-dark"
                  >
                    Read Full →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Reach Out!</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Email</h3>
              <p className="mb-4">
                If you have any questions, please email{' '}
                <a 
                  href="mailto:kw6487@princeton.edu"
                  className="text-princeton-orange hover:text-princeton-orange-dark"
                >
                  kw6487@princeton.edu
                </a>
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Join Our Community</h3>
              <div className="space-y-4">
                <a 
                  href="#" 
                  className="block text-princeton-orange hover:text-princeton-orange-dark"
                >
                  View our recent Emails
                </a>
                <a 
                  href="#" 
                  className="block text-princeton-orange hover:text-princeton-orange-dark"
                >
                  Join the listserv
                </a>
                <a 
                  href="#" 
                  className="block text-princeton-orange hover:text-princeton-orange-dark"
                >
                  Follow us on Twitter
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
    
  );
}