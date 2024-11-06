import Image from "next/image";
import Footer from "./components/Footer";


export default function Home() {
  const princetonOrange = "#F58025";
  const princetonBlack = "#000000";

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-black">
        <div className="absolute inset-0 opacity-50">
          <Image
            src="/princeton-campus.jpg" // Add an image of Princeton's campus
            alt="Princeton Campus"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <h1 className="text-6xl font-bold mb-6">AI@Princeton</h1>
          <p className="text-xl mb-8">
            Advancing artificial intelligence research and education at Princeton University
          </p>
          <a 
            href="#about"
            className={`bg-[${princetonOrange}] text-white px-8 py-3 rounded-full hover:bg-opacity-90 transition-all`}
          >
            Learn More
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className={`text-4xl font-bold mb-12 text-[${princetonOrange}]`}>Who We Are</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg mb-6">
                AI@Princeton is an undergraduate-led student community at Princeton University 
                that focuses on research and engineering developments in Artificial Intelligence. 
                Our aim is to create a place to expose Princeton undergrads to the fast growing 
                field of AI in an accessible way outside of the classroom.
              </p>
              <p className="text-lg">
                We host weekly meetings (with refreshments of course) where students present 
                recent developments and research in AI that they find interesting.
              </p>
            </div>
            <div className="relative h-[400px]">
              <Image
                src="/ai-meeting.jpg" // Add an image of students meeting
                alt="AI@Princeton Meeting"
                fill
                className="object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Latest Updates Section */}
      <section className={`py-20 bg-[${princetonBlack}] text-white`}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12">Latest Updates</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Featured Update */}
            <div className={`bg-[${princetonOrange}] p-8 rounded-lg`}>
              <h3 className="text-2xl font-bold mb-4">
                Prof. Ellen Zhong Talk: ML x Structural Biology
              </h3>
              <p className="mb-4">
                Join us for an exciting talk about cutting-edge research in ML and Structural Biology.
              </p>
              <a href="/news" className="text-white font-bold hover:underline">
                Read More →
              </a>
            </div>
            {/* Recent Events */}
            <div className="space-y-6">
              <div className="bg-white/10 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-2">GPT4 Research Breakthrough</h3>
                <p>Benjamin Lemkin &apos;26 presents his discoveries...</p>
              </div>
              <div className="bg-white/10 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-2">Friday Presentation</h3>
                <p>Learn about machine learning experiences...</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Tiger Trek Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className={`text-4xl font-bold mb-12 text-[${princetonOrange}]`}>AI Tiger Trek</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-lg mb-6">
                Princeton&apos;s AI TigerTrek is a collaboration bringing students to meet leaders 
                in artificial intelligence across Silicon Valley.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-100 rounded-lg">
                  <span className="text-3xl font-bold block">12</span>
                  <span className="text-sm">Selected Students</span>
                </div>
                <div className="text-center p-4 bg-gray-100 rounded-lg">
                  <span className="text-3xl font-bold block">150+</span>
                  <span className="text-sm">Applicants</span>
                </div>
              </div>
              <a 
                href="/aitt" 
                className={`inline-block bg-[${princetonBlack}] text-white px-6 py-3 rounded-full hover:bg-opacity-90`}
              >
                Learn More About AITT
              </a>
            </div>
            <div className="relative h-[400px]">
              <Image
                src="/silicon-valley.jpg" // Add an image from the trek
                alt="AI Tiger Trek in Silicon Valley"
                fill
                className="object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className={`py-20 bg-[${princetonOrange}] text-white`}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-8">Join Our Community</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get involved with AI@Princeton! Join our listserv to stay updated on events, 
            presentations, and opportunities.
          </p>
          <a 
            href="#" 
            className="bg-white text-black px-8 py-3 rounded-full hover:bg-opacity-90 inline-block"
          >
            Join the Listserv
          </a>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}