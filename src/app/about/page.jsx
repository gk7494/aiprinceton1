export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-[#1a1a2e] to-[#16213e] dark:from-white dark:via-gray-50 dark:to-white">
      <div className="relative max-w-6xl mx-auto p-8">
        <h1 className="text-5xl font-extrabold mb-12 text-center text-white dark:text-gray-900">About Us</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <section className="bg-white/5 dark:bg-white/80 backdrop-blur-sm rounded-xl p-8 
              border border-white/10 dark:border-gray-200 shadow-lg transition-transform transform hover:scale-105">
              <h2 className="text-3xl font-semibold mb-4 text-white dark:text-gray-900">Who We Are</h2>
              <p className="text-lg text-gray-300 dark:text-gray-700">
                AI@Princeton is an undergraduate-led student community at Princeton University that focuses on research 
                and engineering developments in Artificial Intelligence. Our aim is to create a place to expose Princeton 
                undergrads to the fast growing field of AI in an accessible way outside of the classroom.
              </p>
              <p className="text-lg text-gray-300 dark:text-gray-700 mt-4">
                This organization is open to all Princeton University students interested in supporting our organization&apos;s mission, regardless of identity, such as race, sex, ethnicity, national origin, or other protected characteristics.
              </p>
            </section>

            <section className="bg-white/5 dark:bg-white/80 backdrop-blur-sm rounded-xl p-8 
              border border-white/10 dark:border-gray-200 shadow-lg transition-transform transform hover:scale-105">
              <h2 className="text-3xl font-semibold mb-4 text-white dark:text-gray-900">How to Join</h2>
              <p className="text-lg text-gray-300 dark:text-gray-700">
                Our goal is to provide resources and opportunities for interested students, so we have no formal 
                membership requirements. We have a listserv where we post information about meetings and events, 
                and we will try our best to update our website regularly as well.
              </p>
            </section>

            <section className="bg-white/5 dark:bg-white/80 backdrop-blur-sm rounded-xl p-8 
              border border-white/10 dark:border-gray-200 shadow-lg transition-transform transform hover:scale-105">
              <h2 className="text-3xl font-semibold mb-4 text-white dark:text-gray-900">Reach Out!</h2>
              <p className="text-lg text-gray-300 dark:text-gray-700">
                If you are interested in getting in touch with the club or have any questions, please email 
                shirley.yu@princeton.edu and mihikatiwari@princeton.edu.
              </p>
            </section>
          </div>

          <div className="space-y-8">
            <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
              <img
                src="/IsabelLectures/EventIsabel1.jpg" 
                alt="AI Community"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-princeton-orange/20 to-transparent"></div>
            </div>

            <section className="bg-white/5 dark:bg-white/80 backdrop-blur-sm rounded-xl p-8 
              border border-white/10 dark:border-gray-200 shadow-lg transition-transform transform hover:scale-105">
              <h2 className="text-3xl font-semibold mb-4 text-white dark:text-gray-900">What We Do</h2>
              <p className="text-lg text-gray-300 dark:text-gray-700">
                We host weekly meetings (with refreshments of course) where students present recent developments and 
                research in AI that they find interesting. Past topics include diffusion models, semantic segmentation, 
                deep learning applications in physics, LangChain, etc. We plan to include all (approved) past discussions 
                and slides in the Resources section of our website. Additionally, we plan social events and faculty Q&A 
                sessions to cultivate our community. Recently, we collaborated with the E-Club to create an AI-focused 
                Tiger Trek, where we flew twelve bright students out to San Francisco to meet distinguished engineers, 
                investors, entrepreneurs, and scientists that work in AI like Fei-Fei Li, Nat Friedman, folks at OpenAI, 
                Anthropic, LangChain, Nuro, and much more!
              </p>
            </section>
          </div>
        </div>
        {/* <p className="text-center text-gray-300 dark:text-gray-700 mt-12">
          AI@Princeton is an undergraduate-led student group at Princeton University that focuses on research and engineering developments in Artificial Intelligence.
        </p> */}
      </div>
    </main>
  )
}
