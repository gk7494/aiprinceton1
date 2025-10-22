'use client';
import { useState } from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Image from 'next/image';

export default function AITTPage() {
    const companies = [
      { name: "OpenAI", logo: "/logos/openai.png" },
      { name: "Google", logo: "/logos/googlelogo.png" },
      { name: "Waymo", logo: "/logos/waymologo.png" },
      { name: "Anyscale", logo: "/logos/anyscalelogo.png"},
      { name: "Stanford HAI", logo: "/logos/stanfordhailogo.png" },
      { name: "ML@Berkeley", logo: "/logos/mlberkeleylogo.png"},
      { name: "General Translation", logo: "/logos/generaltranslation.png"},
      { name: "Anthropic", logo: "/logos/anthropic.png"},
    ];

    const sponsors = {
      platinum: [
        { 
          name: "General Translation, Inc.",
          logo: "/logos/generaltranslation.png",
          description: "A Princeton-founded web infrastructure startup which helps developers ship their software in 100+ languages.",
          link: "https://generaltranslation.com"
        }
      ],
      gold: [
        {
          name: "Jane Street",
          logo: "/logos/janestreet.png",
          description: "A global proprietary trading firm that combines sophisticated technology and a scientific approach to problem solving to deliver innovative solutions in quantitative trading."
        }
      ],
      silver: [
        {
          name: "Princeton University",
          logo: "/logos/princeton.png",
          description: "A world-renowned research university committed to undergraduate education, fostering innovation and interdisciplinary collaboration in artificial intelligence and beyond."
        }
      ]
    };

    const speakers = [
      { id: 1, name: "Fei-Fei Li", affiliation: "Stanford HAI", website: "https://engineering.stanford.edu/people/fei-fei-li", picture: "/AITT/speakers/fei-fei-li.jpg" },
      { id: 2, name: "David Dohan", affiliation: "OpenAI", website: "https://www.ddohan.com/", picture: "/AITT/speakers/david-dohan.jpg" },
      { id: 3, name: "Jason Wei", affiliation: "OpenAI", website: "https://www.jasonwei.net/", picture: "/AITT/speakers/jason-wei.jpg" },
      { id: 4, name: "Jared Kaplan", affiliation: "Anthropic", website: "https://www.linkedin.com/in/jared-kaplan-645843213/", picture: "/AITT/speakers/jared-kaplan.jpg" },
      { id: 5, name: "Nat Friedman", affiliation: "Former CEO of GitHub", website: "https://nat.github.io/hello/", picture: "/AITT/speakers/nat-friedman.jpg" },
      { id: 6, name: "Buck Shlegeris", affiliation: "CTO of Redwood Research", website: "https://linkedin.com/in/buck-shlegeris-a2b89386/", picture: "/AITT/speakers/buck-shlegeris.jpg" },
      { id: 7, name: "Ankush Gola", affiliation: "Co-founder of LangChain", website: "https://www.ankushgola.com/", picture: "/AITT/speakers/ankush-gola.jpg" },
      { id: 8, name: "Jascha-Sohl Dickstein", affiliation: "Google Brain", website: "https://sohldickstein.com/", picture: "/AITT/speakers/jascha-sohl-dickstein.jpg" },
      { id: 9, name: "Dragomir Anguelov", affiliation: "Director at Waymo", website: "https://www.linkedin.com/in/dragomiranguelov/", picture: "/AITT/speakers/dragomir-anguelov.jpg" },
      { id: 10, name: "Tim Shi", affiliation: "Co-founder and CTO at Cresta", website: "https://www.linkedin.com/in/tianlinshi/", picture: "/AITT/speakers/tim-shi.jpg" },
      { id: 11, name: "Robert Nishihara", affiliation: "Founder and CEO of Anyscale", website: "https://www.robertnishihara.com/", picture: "/AITT/speakers/robert-nishihara.jpg" },
      { id: 12, name: "James Currier", affiliation: "Founding Partner of NFX", website: "https://www.linkedin.com/in/jamescurrier/", picture: "/AITT/speakers/james-currier.jpg" },
      { id: 13, name: "Jay Chia", affiliation: "CEO of Eventual", website: "https://www.jaychia.com/about/", picture: "/AITT/speakers/jay-chia.jpg" },
      { id: 14, name: "Sam Liang", affiliation: "CEO of Otter.ai", website: "https://www.linkedin.com/in/samliang/", picture: "/AITT/speakers/sam-liang.jpg" },
    ];

    const galleryImages2024 = [
      { src: "/AITT/events2024/abhishek.jpg", alt: "With Abhishek Das at Salesforce Park!" },
      { src: "/AITT/events2024/lishali.png", alt: "Dinner with Lisha Li from Rosebud AI and Slater Stich from Bain Capital Ventures." },
      { src: "/AITT/events2024/nuro.gif", alt: "Perception presentation at Nuro." },
      { src: "/AITT/events2024/waymo.jpg", alt: "With Dragomir Anguelov at Waymo's headquarters, in front of a self-driving car." },
      { src: "/AITT/events2024/noambrown.jpg", alt: "With Noam Brown from OpenAI at a coffee shop." },
      { src: "/AITT/events2024/jerryliu.jpg", alt: "Meeting with Jerry Liu from Llama." },
      { src: "/AITT/events2024/hanlintang.gif", alt: "Our group at Databricks' office with Hanlin Tang." },
      { src: "/AITT/events2024/sebastianthrun.jpg", alt: "Our group in conversation with Sebastian Thrun at Salesforce Park." },
    ];

    const galleryImages2025 = [
      { src: "/AITT/events2025/openai-david-dohan.jpg", alt: "OpenAI with David Dohan" },
      { src: "/AITT/events2025/google-deepmind-katherine-lee.jpg", alt: "Google DeepMind with Katherine Lee" },
      { src: "/AITT/events2025/codeium-kevin-hou.jpg", alt: "Codeium with Kevin Hou" },
      { src: "/AITT/events2025/sequoia-capital-charlie-curnin.jpg", alt: "Sequoia Capital with Charlie Curnin" },
      { src: "/AITT/events2025/microsoft-chris-young.jpg", alt: "Microsoft with Chris Young" },
      { src: "/AITT/events2025/perplexity-abdul-al-tair.jpg", alt: "Perplexity with Abdul Al Tair" },
      { src: "/AITT/events2025/cais-dan-hendrycks.jpeg", alt: "The Center for AI Safety (CAIS) with Dan Hendrycks" },
      { src: "/AITT/events2025/broadcom-sheng-zhang.jpg", alt: "Broadcom with Sheng Zhang" },
    ];

    const leaders2025 = [
      {
        name: "James Zhang",
        role: "Class of 2025, COS",
        image: "/officers/james_zhang.jpg",
        description: "Leader of AI Tiger Trek 2025",
        linkedin: "https://www.linkedin.com/in/jzhang512/",
      },
      {
        name: "Joie Zhang",
        role: "Class of 2026, COS",
        image: "/officers/joie.jpg",
        description: "Leader of AI Tiger Trek 2025",
        linkedin: "https://www.linkedin.com/in/joie-zhang/",
      },
      {
        name: "Tenzing Sherpa",
        role: "Class of 2027, COS Major",
        image: "/officers/Tenzing.jpg",
        description: "Leader of AI Tiger Trek 2025",
        linkedin: "https://www.linkedin.com/in/tenzingsherpaa/",
      },
      {
        name: "Kia",
        role: "Class of 2027, Math Major",
        image: "/officers/kia.jpg",
        description: "Leader of AI Tiger Trek 2025",
        linkedin: "https://www.linkedin.com/in/kia-ghods/",
      },
    ];

    const leaders2026 = [
      {
        name: "Aman Dutta",
        role: "Class of 2027 \n Physics",
        image: "/officers/aman_dutta.jpg",
        description: "Leader of AI Tiger Trek 2026",
        linkedin: "www.linkedin.com/in/dutta-aman",
      },
      {
        name: "Grace Sun",
        role: "Class of 2027 \n Computer Science",
        image: "/officers/grace_sun.jpeg",
        description: "Leader of AI Tiger Trek 2026",
        linkedin: "https://www.linkedin.com/in/sun-grace",
      },
      {
        name: "Maggie Wang",
        role: "Class of 2026 \n Computer Science",
        image: "/officers/maggie_wang.jpeg",
        description: "Leader of AI Tiger Trek 2026",
        linkedin: "https://www.linkedin.com/in/maggiewang0785",
      },
      {
        name: "Shirley Yu",
        role: "Class of 2027 \n Computer Science",
        image: "/officers/shirley_yu.jpeg",
        description: "Leader of AI Tiger Trek 2026",
        linkedin: "http://www.linkedin.com/in/shirley-x-yu",
      },
    ];
    const sliderSettings = {
      dots: false,
      infinite: true,
      speed: 5000,
      slidesToShow: 4,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 0,
      cssEase: 'linear',
      pauseOnHover: false,
      arrows: false,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 3,
          }
        },
        {
          breakpoint: 600,
          settings: {
            slidesToShow: 2,
          }
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
          }
        }
      ]
    };

    const [currentPage, setCurrentPage] = useState(0);
    const speakersPerPage = 6;

    const handleNextPage = () => {
        if ((currentPage + 1) * speakersPerPage < speakers.length) {
            setCurrentPage(currentPage + 1);
        }
    };

    const handlePrevPage = () => {
        if (currentPage > 0) {
            setCurrentPage(currentPage - 1);
        }
    };

    const paginatedSpeakers = speakers.slice(
        currentPage * speakersPerPage,
        (currentPage + 1) * speakersPerPage
    );

    return (
      <main className="min-h-screen bg-white text-gray-900">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-orange-600 to-black text-white py-20">
          <div className="max-w-6xl mx-auto px-8 text-center">
            <Image src="/logos/aittLogo.png" alt="AITT Logo" width={250} height={250} className="mx-auto mb-4" />
            <h1 className="text-6xl font-extrabold mb-4">AI Tiger Trek</h1>
            <p className="text-2xl mb-6">
              Embark on a journey to connect with the pioneers of artificial intelligence.
            </p>
          </div>
        </section>

        {/* Partner Companies Carousel */}
        <section className="py-16 px-8">
          <div className="max-w-6xl mx-auto">
            <Slider {...sliderSettings}>
              {companies.map((company, index) => (
                <div 
                  key={index} 
                  className="flex justify-center items-center bg-white p-6 rounded-lg shadow-md transition-colors"
                >
                  <Image 
                    src={company.logo} 
                    alt={company.name} 
                    className="h-20 w-auto mx-auto"
                    width={80}
                    height={80} 
                  />
                </div>
              ))}
            </Slider>
          </div>
        </section>

        {/* Sponsors Section (Uniform Styling) */}
        <section className="py-16 px-8 bg-gray-50">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-12">Our Sponsors</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Platinum Sponsor */}
                        {sponsors.platinum.map((sponsor, index) => (
                            <div key={index} className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 text-center">
                                <div className="flex items-center justify-center h-32">
                                    <Image src={sponsor.logo} alt={sponsor.name} width={200} height={100} className="object-contain" />
                                </div>
                                <p className="text-sm text-gray-600 mt-4">{sponsor.description}</p>
                                <a href={sponsor.link} className="text-blue-600 mt-2 block" target="_blank" rel="noopener noreferrer">
                                    Visit {sponsor.name}
                                </a>
                            </div>
                        ))}

                        {/* Gold Sponsor */}
                        {sponsors.gold.map((sponsor, index) => (
                            <div key={index} className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 text-center">
                                <div className="flex items-center justify-center h-32">
                                    <Image src={sponsor.logo} alt={sponsor.name} width={160} height={80} className="object-contain" />
                                </div>
                                <p className="text-sm text-gray-600 mt-4">{sponsor.description}</p>
                            </div>
                        ))}

                        {/* Silver Sponsor */}
                        {sponsors.silver.map((sponsor, index) => (
                            <div key={index} className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 text-center">
                                <div className="flex items-center justify-center h-32">
                                    <Image src={sponsor.logo} alt={sponsor.name} width={160} height={80} className="object-contain" />
                                </div>
                                <p className="text-sm text-gray-600 mt-4">{sponsor.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        {/* What is AITT Section */}
        <section className="py-16 px-8 bg-gray-100">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-blue-600">What is AI TigerTrek (AITT)?</h2>
            <p className="text-lg mb-8">
              Princeton&apos;s AI TigerTrek is a transformative experience that bridges the gap between academia and industry. 
              By connecting students with top engineers, investors, entrepreneurs, and researchers, AITT provides a unique 
              opportunity to engage with the pioneers shaping the future of artificial intelligence.
            </p>
            <p className="text-lg mb-8">
              Our mission is to inspire and equip the next generation of leaders in AI by offering unparalleled access to 
              insights and mentorship from the field&apos;s most influential figures.
            </p>
            {/* <p className="text-lg mb-8">
              Interested in AITT 2026? Apply by October 17, 2025!
            </p>
            <a 
              href="https://forms.gle/PjyaYMNuMXBsV7p18"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Apply Now
            </a> */}
          </div>
        </section>

        {/* 2025 Photo Gallery Section */}
        <section className="py-16 px-8 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">AITT 2025 Pictures</h2>
            <p className="text-lg mb-8">Below are highlights from the AITT 2025 trip!</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {galleryImages2025.map((image, index) => (
                <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Image src={image.src} alt={image.alt} className="w-full h-auto" width={300} height={200} />
                  <p className="p-2 text-center text-gray-600">{image.alt}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2024 Photo Gallery Section */}
        <section className="bg-gray-100 py-16 px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">AITT 2024 Pictures</h2>
            <p className="text-lg mb-8">Below are highlights from the AITT 2024 trip!</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {galleryImages2024.map((image, index) => (
                <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Image src={image.src} alt={image.alt} className="w-full h-auto" width={300} height={200} />
                  <p className="p-2 text-center text-gray-600">{image.alt}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2023 Trek Section */}
        <section className="py-16 px-8">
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
                  className="bg-white p-4 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow"
                >
                  <Image 
                    src={company.logo} 
                    alt={company.name} 
                    width={80} 
                    height={80} 
                    className="mx-auto mb-2" 
                  />
                  <p className="text-gray-800">{company.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Speakers Grid Section with Pagination */}
        <section className="py-16 px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Speakers</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {paginatedSpeakers.map((speaker, index) => {
                let domain = '';
                try {
                  const url = new URL(speaker.website);
                  domain = url.hostname.replace('www.', '');
                } catch (error) {
                  console.error(`Invalid URL for speaker ${speaker.name}: ${speaker.website}`);
                }

                return (
                  <a 
                    key={index} 
                    href={speaker.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block bg-white p-6 rounded-lg shadow-md hover:bg-gray-100 transition-colors h-full"
                  >
                    <div className="flex flex-col h-full">
                      <div className="flex items-start space-x-4 mb-4">
                        <div className="flex-shrink-0">
                          <Image 
                            src={speaker.picture} 
                            alt={speaker.name} 
                            width={100} 
                            height={100} 
                            className="rounded-lg object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 truncate">{speaker.name}</h3>
                          <p className="text-sm text-gray-600 truncate">{speaker.affiliation}</p>
                          <p className="text-sm text-gray-500 truncate">@{speaker.name.replace(/\s+/g, '').toLowerCase()}</p>
                          {domain && <p className="text-sm text-blue-500 truncate">{domain}</p>}
                        </div>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
            <div className="flex justify-between mt-8">
              <button 
                onClick={handlePrevPage} 
                disabled={currentPage === 0} 
                className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg disabled:opacity-50 transition-colors"
              >
                Previous
              </button>
              <button 
                onClick={handleNextPage} 
                disabled={(currentPage + 1) * speakersPerPage >= speakers.length} 
                className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg disabled:opacity-50 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        </section>

        {/* AITT 2026 Team Section */}
        <section className="bg-gray-50 py-16 px-8">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">AITT 2026 Team</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {leaders2026.map((leader, index) => (
                <div 
                  key={index}
                  className="bg-white p-4 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow"
                >
                  <div className="aspect-w-1 aspect-h-1 mb-6">
                    <Image 
                      src={leader.image} 
                      alt={leader.name} 
                      width={200} 
                      height={200} 
                      className="mx-auto mb-2 rounded-lg object-cover" 
                    />
                  </div>
                  <h3 className="text-2xl font-semibold text-white dark:text-black mb-2">{leader.name}</h3>
                  <p className="text-gray-500 dark:text-gray-500 mb-4 whitespace-pre-line">{leader.role}</p>
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-princeton-orange hover:text-princeton-orange-dark transition-colors"
                  >
                    LinkedIn Profile
                  </a>
                  {/* <p className="text-gray-800">{leader.name}</p> */}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-8 text-center">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Interested in AITT?</h2>
            <p className="text-lg mb-8">
              {/* Applications are due October 17, 2025! */}
              Stay tuned for announcements about next year&apos;s AI Tiger Trek!
            </p>
            {/* <a 
              href="https://forms.gle/PjyaYMNuMXBsV7p18"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Apply Now
            </a> */}
          </div>
        </section>
        
      </main>
    );
}