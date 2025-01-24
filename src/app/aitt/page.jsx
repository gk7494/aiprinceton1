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
          name: "General Translation",
          logo: "/logos/generaltranslation.png",
          description: "A pioneering company in AI-powered language translation and cross-cultural communication solutions, making global connections seamless and accessible."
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

    const galleryImages = [
      { src: "/AITT/events/abhishek.jpg", alt: "With Abhishek Das at Salesforce Park!" },
      { src: "/AITT/events/lishali.png", alt: "Dinner with Lisha Li from Rosebud AI and Slater Stich from Bain Capital Ventures." },
      { src: "/AITT/events/nuro.gif", alt: "Perception presentation at Nuro." },
      { src: "/AITT/events/waymo.jpg", alt: "With Dragomir Anguelov at Waymo's headquarters, in front of a self-driving car." },
      { src: "/AITT/events/noambrown.jpg", alt: "With Noam Brown from OpenAI at a coffee shop." },
      { src: "/AITT/events/jerryliu.jpg", alt: "Meeting with Jerry Liu from Llama." },
      { src: "/AITT/events/hanlintang.gif", alt: "Our group at Databricks' office with Hanlin Tang." },
      { src: "/AITT/events/sebastianthrun.jpg", alt: "Our group in conversation with Sebastian Thrun at Salesforce Park." },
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
      <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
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
                  className="flex justify-center items-center bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md transition-colors"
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

        {/* Sponsors Section */}
        <section className="py-16 px-8 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Our Sponsors</h2>
            
            <div className="flex flex-col md:flex-row gap-8">
              {/* Platinum Sponsors Column */}
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-6 text-center">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-500 to-gray-300">
                    Platinum Sponsors
                  </span>
                </h3>
                <div className="flex flex-col gap-6">
                  {sponsors.platinum.map((sponsor, index) => (
                    <div key={index} className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600">
                      <div className="flex items-center justify-center h-32 mb-4">
                        <Image 
                          src={sponsor.logo} 
                          alt={sponsor.name} 
                          width={200} 
                          height={100} 
                          className="object-contain"
                        />
                      </div>
                      <p className="text-center text-sm text-gray-600 dark:text-gray-300">{sponsor.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gold Sponsors Column */}
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-6 text-center">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-yellow-300">
                    Gold Sponsors
                  </span>
                </h3>
                <div className="flex flex-col gap-6">
                  {sponsors.gold.map((sponsor, index) => (
                    <div key={index} className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                      <div className="flex items-center justify-center h-32 mb-4">
                        <Image 
                          src={sponsor.logo} 
                          alt={sponsor.name} 
                          width={160} 
                          height={80} 
                          className="object-contain"
                        />
                      </div>
                      <p className="text-center text-sm text-gray-600 dark:text-gray-300">{sponsor.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Silver Sponsors Column */}
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-6 text-center">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-400 to-gray-300">
                    Silver Sponsors
                  </span>
                </h3>
                <div className="flex flex-col gap-6">
                  {sponsors.silver.map((sponsor, index) => (
                    <div key={index} className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                      <div className="flex items-center justify-center h-32 mb-4">
                        <Image 
                          src={sponsor.logo} 
                          alt={sponsor.name} 
                          width={160} 
                          height={80} 
                          className="object-contain"
                        />
                      </div>
                      <p className="text-center text-sm text-gray-600 dark:text-gray-300">{sponsor.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leaders of 2025 AI Tiger Trek Section */}
        <section className="py-16 px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Leaders of 2025 AI Tiger Trek</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-8">
              {leaders2025.map((leader, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex flex-col items-center">
                  <div className="flex-shrink-0 w-full h-5/9 mb-4">
                    <Image 
                      src={leader.image} 
                      alt={leader.name} 
                      width={300} 
                      height={300} 
                      className="object-cover w-full h-full rounded-lg" 
                    />
                  </div>
                  <div className="flex-grow flex flex-col items-center">
                    <h3 className="text-xl font-semibold">{leader.name}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{leader.role}</p>
                    <p className="text-gray-500 dark:text-gray-300">{leader.description}</p>
                    <a href={leader.linkedin} className="text-blue-500 dark:text-blue-400 mt-2 block">LinkedIn</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What is AITT Section */}
        <section className="py-16 px-8 bg-gray-100 dark:bg-gray-800">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-blue-600 dark:text-blue-400">What is AI TigerTrek (AITT)?</h2>
            <p className="text-lg mb-8">
              Princeton&apos;s AI TigerTrek is a transformative experience that bridges the gap between academia and industry. 
              By connecting students with top engineers, investors, entrepreneurs, and researchers, AITT provides a unique 
              opportunity to engage with the pioneers shaping the future of artificial intelligence.
            </p>
            <p className="text-lg mb-8">
              Our mission is to inspire and equip the next generation of leaders in AI by offering unparalleled access to 
              insights and mentorship from the field&apos;s most influential figures.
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
                  <Image 
                    src={company.logo} 
                    alt={company.name} 
                    width={80} 
                    height={80} 
                    className="mx-auto mb-2" 
                  />
                  <p className="text-gray-800 dark:text-gray-200">{company.name}</p>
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
                    className="block bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <Image src={speaker.picture} alt={speaker.name} width={128} height={128} className="rounded-lg object-cover" />
                      <div>
                        <h3 className="text-xl font-semibold">{speaker.name}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{speaker.affiliation}</p>
                        <p className="text-gray-500 dark:text-gray-300">@{speaker.name.replace(/\s+/g, '').toLowerCase()}</p>
                        {domain && <p className="text-blue-500 dark:text-blue-400">{domain}</p>}
                      </div>
                    </div>
                    <p className="mt-4 text-gray-700 dark:text-gray-300">
                      {/* Add a brief description or quote from the speaker here */}
                    </p>
                  </a>
                );
              })}
            </div>
            <div className="flex justify-between mt-8">
              <button 
                onClick={handlePrevPage} 
                disabled={currentPage === 0} 
                className="bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg disabled:opacity-50 transition-colors"
              >
                Previous
              </button>
              <button 
                onClick={handleNextPage} 
                disabled={(currentPage + 1) * speakersPerPage >= speakers.length} 
                className="bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg disabled:opacity-50 transition-colors"
              >
                Next
              </button>
            </div>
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
                  <Image src={image.src} alt={image.alt} className="w-full h-auto" width={300} height={200} />
                  <p className="p-2 text-center text-gray-600 dark:text-gray-300">{image.alt}</p>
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