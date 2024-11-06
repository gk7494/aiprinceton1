export default function NewsPage() {
    const newsItems = [
      {
        author: "Team Member 1",
        title: "Prof. Ellen Zhong Talk: Cutting Edge Research in ML x Structural Biology",
        date: "10/4/2024",
        preview: "Al@Princeton is thrilled to invite Professor Ellen Zhong to talk about her exciting current research on the intersection of ML and Structural Biology.",
        slug: "ellen-zhong-talk",
      },
      {
        author: "Team Member 2",
        title: "Method Discovered to Jailbreak GPT4 and Bypass its Filters-by our own Benjamin Lemkin '26",
        date: "3/29/2024",
        preview: "Hope everybody's had a great first week back from spring break! This Friday, we're excited to announce a very cool presentation—our very own Benjamin Lemkin (26') has discovered a clever methodology to jailbreak and circumvent the safety filters of GPT4!",
        slug: "gpt4-jailbreak-discovery",
      },
      {
        author: "Team Member 1",
        title: "[Al@PRINCETON] FRIDAY PRESENTATION!!!",
        date: "2/16/2024",
        preview: "Have you ever wondered about how machines learn from their own experiences? Do you want to discover the secrets behind the success of Atari games and robotic control?",
        slug: "friday-presentation-rl",
      },
      {
        author: "Team Member 1",
        title: "AI@PRINCETON FALL 2023 KICKOFF 🚀",
        date: "9/11/2023",
        preview: "Hi everyone! AI@Princeton is excited to announce our kickoff event for this semester, which will feature a roadmap of our planned events! You definitely don't want to miss it! ⌚ When? Friday, September 15th at 5:00pm ⌚ 🏛️ Where? Frist 302 🏛️",
        slug: "fall-2023-kickoff",
      },
    ];
  
    return (
      <main className="min-h-screen p-8 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-12 text-center">Latest Updates</h1>
  
        <div className="space-y-12">
          {newsItems.map((item, index) => (
            <article 
              key={index} 
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-600">{item.date}</span>
                  <span className="text-blue-600">{item.author}</span>
                </div>
                
                <h2 className="text-2xl font-bold mb-4 text-gray-900">
                  {item.title}
                </h2>
                
                <p className="text-gray-700 mb-6 line-clamp-3">
                  {item.preview}
                </p>
                
                <div className="flex justify-between items-center">
                  <a 
                    href={`/news/${item.slug}`}
                    className="text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center group"
                  >
                    Read Full
                    <svg 
                      className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </a>
                  
                  <div className="flex space-x-4">
                    <button className="text-gray-500 hover:text-blue-600">
                      <span className="sr-only">Share</span>
                      <svg 
                        className="w-5 h-5" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    );
  }