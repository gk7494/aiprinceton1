'use client';
import { useEffect, useRef } from 'react';
import { DataSet, Network } from 'vis-network/standalone';

export default function AITTPage() {
    const companies = [
      'OpenAI', 'Google', 'Waymo', 'Anyscale', 'Stanford HAI', 'ML@Berkeley'
    ];

    const speakers = [
      { id: 1, name: "Fei-Fei Li", affiliation: "Stanford HAI" },
      { id: 2, name: "David Dohan", affiliation: "OpenAI" },
      { id: 3, name: "Jason Wei", affiliation: "OpenAI" },
      { id: 4, name: "Jared Kaplan", affiliation: "Anthropic" },
      { id: 5, name: "Nat Friedman", affiliation: "Former CEO of GitHub" },
      { id: 6, name: "Buck Shlgeris", affiliation: "CTO of Redwood Research" },
      { id: 7, name: "Ankush Gola", affiliation: "Co-founder of LangChain" },
      { id: 8, name: "Jascha-Sohl Dickstein", affiliation: "Google Brain" },
      { id: 9, name: "Dragomir Anguelov", affiliation: "Director at Waymo" },
      { id: 10, name: "Tim Shi", affiliation: "Co-founder and CTO at Cresta" },
      { id: 11, name: "Robert Nishihara", affiliation: "Founder and CEO of Anyscale" },
      { id: 12, name: "James Currier", affiliation: "Founding Partner of NFX" },
      { id: 13, name: "Jay Chia", affiliation: "CEO of Eventual" },
      { id: 14, name: "Sam Liang", affiliation: "CEO of Otter.ai" },
    ];

    // Hypothetical connections between speakers
    const connections = [
      { from: 1, to: 2 }, // Fei-Fei Li knows David Dohan
      { from: 1, to: 4 }, // Fei-Fei Li knows Jared Kaplan
      { from: 2, to: 3 }, // David Dohan knows Jason Wei
      { from: 3, to: 4 }, // Jason Wei knows Jared Kaplan
      { from: 5, to: 6 }, // Nat Friedman knows Buck Shlgeris
      { from: 7, to: 8 }, // Ankush Gola knows Jascha-Sohl Dickstein
      { from: 9, to: 10 }, // Dragomir Anguelov knows Tim Shi
      { from: 11, to: 12 }, // Robert Nishihara knows James Currier
      { from: 13, to: 14 }, // Jay Chia knows Sam Liang
      // Add more connections as needed
    ];

    const galleryImages = [
      { src: "/images/nuro1.jpg", alt: "With Abhishek Das at Salesforce Park!" },
      { src: "/images/nuro2.jpg", alt: "Dinner with Lisha Li from Rosebud AI and Slater Stich from Bain Capital Ventures." },
      { src: "/images/nuro3.jpg", alt: "Perception presentation at Nuro." },
      { src: "/images/nuro4.jpg", alt: "With Dragomir Anguelov at Waymo’s headquarters, in front of a self-driving car." },
      { src: "/images/nuro5.jpg", alt: "With Noam Brown from OpenAI at a coffee shop." },
      { src: "/images/nuro6.jpg", alt: "Meeting with Jerry Liu from Llama." },
      { src: "/images/nuro7.jpg", alt: "Our group at Databricks’ office with Hanlin Tang." },
      { src: "/images/nuro8.jpg", alt: "Our group in conversation with Sebastian Thrun at Salesforce Park." },
    ];

    const graphRef = useRef(null);

    useEffect(() => {
        const nodes = new DataSet(
            speakers.map(speaker => ({
                id: speaker.id,
                label: speaker.name,
                title: speaker.affiliation,
                shape: 'dot',
                color: '#6a6a6a'
            }))
        );

        const edges = new DataSet(connections);

        const data = { nodes, edges };
        const options = {
            layout: {
                hierarchical: false,
            },
            physics: {
                enabled: false, // Disable physics to prevent zooming and panning
            },
            interaction: {
                zoomView: false, // Disable zooming
                dragView: false, // Disable dragging the view
            },
            nodes: {
                font: {
                    size: 14,
                },
            },
            height: '400px', // Set a fixed height for the graph
            width: '100%', // Set width to 100% of the container
        };

        const network = new Network(graphRef.current, data, options);

        return () => {
            network.destroy();
        };
    }, [speakers, connections]);

    return (
      <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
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
            <p className="text-lg mb-8">
              Princeton’s AI TigerTrek is a collaboration between AI@Princeton and the Princeton 
              Entrepreneurship Club to bring interested Princeton students to meet and talk to 
              engineers, investors, entrepreneurs, and researchers who have made a significant 
              impact in the ever-growing field of artificial intelligence.
            </p>
          </div>
        </section>

        {/* 2023 Trek Section */}
        <section className="bg-gray-50 dark:bg-gray-800 py-16 px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">2023 AI Tiger Trek</h2>
            <p className="text-lg mb-8">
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
                  className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow"
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Speakers Graph Section */}
        <section className="py-16 px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Speakers List</h2>
            <div ref={graphRef} style={{ height: '400px', width: '100%' }}></div>
          </div>
        </section>

        {/* Photo Gallery Section */}
        <section className="bg-gray-50 dark:bg-gray-800 py-16 px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">AITT 2024 Pictures</h2>
            <p className="text-lg mb-8">Below are highlights from the AITT 2024 trip!</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {galleryImages.map((image, index) => (
                <div key={index} className="bg-white dark:bg-gray-700 rounded-lg overflow-hidden shadow-md">
                  <img src={image.src} alt={image.alt} className="w-full h-auto" />
                  <p className="p-2 text-center text-gray-600">{image.alt}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-8 text-center">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Interested in AITT 2024?</h2>
            <p className="text-lg mb-8">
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