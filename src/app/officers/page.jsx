export default function Officers() {
    const officers = [
      {
        name: "Kevin Wang",
        role: "President",
        image: "/officers/kevin.jpg", // Add actual image paths
        description: "Class of 2024, Computer Science",
        linkedin: "https://linkedin.com/in/...", // Add actual LinkedIn URL
      },
      // Add other officers here with similar structure
    ];
  
    return (
      <main className="min-h-screen p-8 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-12 text-center">Our Officers</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {officers.map((officer, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="aspect-w-1 aspect-h-1">
                <img
                  src={officer.image}
                  alt={officer.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-semibold mb-2">{officer.name}</h2>
                <h3 className="text-xl text-gray-600 mb-3">{officer.role}</h3>
                <p className="text-gray-700 mb-4">{officer.description}</p>
                <a
                  href={officer.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800"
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