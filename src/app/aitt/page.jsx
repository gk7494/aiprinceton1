export default function AITTPage() {
    const companies = [
      'OpenAI', 'Google', 'Waymo', 'Anyscale', 'Stanford HAI', 'ML@Berkeley'
    ];
  
    return (
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
          <div className="max-w-6xl mx-auto px-8">
            <h1 className="text-5xl font-bold mb-6">AI Tiger Trek</h1>
            <p className="text-xl max-w-2xl">
              Connecting Princeton students with leaders in artificial intelligence
            </p>
          </div>
        </section>
  
        {/* What is AITT Section */}
        <section className="py-16 px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">What is AI TigerTrek (AITT)?</h2>
            <p className="text-lg text-gray-700 mb-8">
              Princeton&apos;s AI TigerTrek is a collaboration between AI@Princeton and the Princeton 
              Entrepreneurship Club to bring interested Princeton students to meet and talk to 
              engineers, investors, entrepreneurs, and researchers who have made a significant 
              impact in the ever-growing field of artificial intelligence.
            </p>
          </div>
        </section>
  
        {/* 2023 Trek Section */}
        <section className="bg-gray-50 py-16 px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">2023 AI Tiger Trek</h2>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">12</div>
                <div className="text-gray-600">Selected Students</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">150+</div>
                <div className="text-gray-600">Total Applicants</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">6</div>
                <div className="text-gray-600">Days in San Francisco</div>
              </div>
            </div>
  
            <p className="text-lg text-gray-700 mb-8">
              In our first iteration of AITT, we selected 12 students out of over 150 applicants 
              to fly to San Francisco during Spring Break (Mar 12-17, 2023) to meet individuals 
              from OpenAI, Google, Waymo, Anyscale, Stanford HAI, etc. as well as student groups 
              from ML@Berkeley and the Friends and Family entrepreneurship group at Stanford. 
              Students were not expected to have an extensive background in AI, so we hosted a 
              one-week bootcamp on recent topics in AI prior to the trip.
            </p>
  
            {/* Companies Grid */}
            <h3 className="text-2xl font-semibold mb-6">Companies & Organizations Visited</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {companies.map((company, index) => (
                <div 
                  key={index}
                  className="bg-white p-4 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow"
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
        </section>
  
        {/* CTA Section */}
        <section className="py-16 px-8 text-center">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Interested in AITT 2024?</h2>
            <p className="text-lg text-gray-700 mb-8">
              Stay tuned for announcements about next year&apos;s AI Tiger Trek!
            </p>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Join Our Mailing List
            </button>
          </div>
        </section>
      </main>
    );
  }