export default function Officers() {
  const officers = [
    {
      name: "Kevin Wang",
      role: "Co-President",
      image: "/officers/kevin.jpg", // Add actual image paths
      description: "Class of 2024, Computer Science",
      linkedin: "https://linkedin.com/in/...", // Add actual LinkedIn URL
    },
    {
      name: "Shivam Kak",
      role: "Co-President",
      image: "/officers/shivam.jpg", // Add actual image paths
      description: "Class of 2024, Computer Science",
      linkedin: "https://linkedin.com/in/shivam", // Add actual LinkedIn URL
    },
    {
      name: "Sanjana Venkatesh",
      role: "Officer",
      image: "/officers/sanjana.jpg", // Add actual image paths
      description: "Class of 2024, Computer Science",
      linkedin: "https://linkedin.com/in/sanjana", // Add actual LinkedIn URL
    },
    {
      name: "Stefan Elez",
      role: "Officer",
      image: "/officers/stefan.jpg", // Add actual image paths
      description: "Class of 2024, Computer Science",
      linkedin: "https://linkedin.com/in/stefan", // Add actual LinkedIn URL
    },
    {
      name: "Ethan Caldwell",
      role: "Officer",
      image: "/officers/ethan.jpg", // Add actual image paths
      description: "Class of 2024, Computer Science",
      linkedin: "https://linkedin.com/in/ethan", // Add actual LinkedIn URL
    },
    // Add other officers here with similar structure
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-[#1a1a2e] to-[#16213e] p-8 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-12 text-center text-white">AI @ Princeton</h1>
      <h2 className="text-3xl font-semibold mb-8 text-center text-white">Our Team</h2>
      <h3 className="text-2xl font-bold mb-6 text-center text-white">2024 Officers</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {officers.map((officer, index) => (
          <div key={index} className="bg-white/5 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden p-6 transition-all hover:bg-white/10">
            <div className="aspect-w-1 aspect-h-1">
              <img
                src={officer.image}
                alt={officer.name}
                className="w-full h-full object-cover rounded-t-lg"
              />
            </div>
            <div className="p-4">
              <h2 className="text-2xl font-semibold mb-2 text-white">{officer.name}</h2>
              <h3 className="text-xl text-gray-300 mb-3">{officer.role}</h3>
              <p className="text-gray-300 mb-4">{officer.description}</p>
              <a
                href={officer.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-princeton-orange hover:text-princeton-orange-dark"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}