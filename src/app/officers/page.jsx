'use client';

import { ThemeToggle } from '../components/ThemeToggle';
import Image from 'next/image';

export default function Officers() {
  const officers2025 = [
    {
      name: "Joie Zhang",
      role: "Co-President",
      image: "/officers/joie.jpg",
      description: "Class of 2026, Computer Science",
      linkedin: "https://www.linkedin.com/in/joie-zhang/",
    },
    {
      name: "Isabel Liu",
      role: "Co-President",
      image: "/officers/isabel_liu-4fafe11f.png",
      description: "Class of 2026, Computer Science",
      linkedin: "https://www.linkedin.com/in/isabelyijieliu/",
    },
    {
      name: "Aman Dutta",
      role: "Treasurer and AI TigerTrek Director",
      image: "/officers/aman_dutta.jpg",
      description: "Class of 2027, Physics",
      linkedin: "https://www.linkedin.com/in/dutta-aman/",
    },
    {
      name: "Grace Sun",
      role: "AI TigerTrek Director",
      image: "/officers/grace_sun.jpeg",
      description: "Class of 2027, Computer Science",
      linkedin: "https://www.linkedin.com/in/sun-grace",
    },
    {
      name: "Maggie Wang",
      role: "AI TigerTrek Director",
      image: "/officers/maggie_wang.jpeg",
      description: "Class of 2026, Computer Science",
      linkedin: "https://www.linkedin.com/in/maggiewang0785",
    },
    {
      name: "Shirley Yu",
      role: "AI TigerTrek Director",
      image: "/officers/shirley_yu.jpeg",
      description: "Class of 2027, Computer Science",
      linkedin: "http://www.linkedin.com/in/shirley-x-yu",
    },
    {
      name: "Tenzing Sherpa",
      role: "Media Chair",
      image: "/officers/Tenzing.jpg",
      description: "Class of 2027, Computer Science",
      linkedin: "",
    },
    {
      name: "Kevin Wang",
      role: "Workshops Chair",
      image: "/officers/kevin_wang-26bbc86b.jpeg",
      description: "Class of 2026, Computer Science",
      linkedin: "https://www.linkedin.com/in/kevin-wang-72a21524b/",
    },
    {
      name: "Ishaan Javali",
      role: "Workshops Chair",
      image: "/officers/ishaan_javali.jpg",
      description: "Class of 2026, Computer Science",
      linkedin: ""
    },
  ];
  const officers2024 = [
    {
      name: "Kevin Wang",
      role: "Co-President",
      image: "/officers/kevin_wang-26bbc86b.jpeg",
      description: "Class of 2026, Computer Science",
      linkedin: "https://www.linkedin.com/in/kevin-wang-72a21524b/",
    },
    {
      name: "Shivam Kak",
      role: "Co-President",
      image: "/officers/shivam_kak-0dd38696.jpg",
      description: "Class of 2026, Computer Science",
      linkedin: "https://www.linkedin.com/in/shivamkak/",
    },
    {
      name: "Isabel Liu",
      role: "Officer",
      image: "/officers/isabel_liu-4fafe11f.png",
      description: "Class of 2026, Computer Science",
      linkedin: "https://www.linkedin.com/in/isabelyijieliu/",
    },
    {
      name: "Ethan Caldwell",
      role: "Officer",
      image: "/officers/ethan_caldwell-eb3dd3b1.jpg",
      description: "Class of 2027, Computer Science",
      linkedin: "https://www.linkedin.com/in/ethancaldwell23/",
    },
    {
      name: "Sanjana Venkatesh",
      role: "Officer",
      image: "/officers/sanjana_venkatesh-823f1d62.jpg",
      description: "Class of 2026, Electrical and Computer Engineering",
      linkedin: "https://www.linkedin.com/in/sanjanavenkatesh8/",
    },
  ];

  const officers2023 = [
    {
      name: "Alex Zhang",
      role: "President",
      image: "/officers/alexzhang.jpg",
      description: "Class of 2024, Computer Science",
      linkedin: "https://www.linkedin.com/in/alexzhang13/",
    },
    {
      name: "Michael Tang",
      role: "Vice President",
      image: "/officers/michael_tang-0799aaf7.jpg",
      description: "Class of 2024, Computer Science",
      linkedin: "https://www.linkedin.com/in/michael-w-tang/",
    },
    {
      name: "Jiatong Yu",
      role: "Founder",
      image: "/officers/jiatong_yu-f99320be.jpg",
      description: "Class of 2024, Computer Science",
      linkedin: "https://www.linkedin.com/in/jiatong-yu",
    },
    {
      name: "Evan Dogariu",
      role: "Founder",
      image: "/officers/evan_dogariu.jpg",
      description: "Class of 2024, Computer Science",
      linkedin: "https://www.linkedin.com/in/evandogariu",
    },
    

  ];

  return (
    <main className="min-h-screen bg-gray-900 dark:bg-white text-gray-100 dark:text-gray-900">

      {/* Hero Section with Large Title */}
      {/* <div className="relative py-24 px-6 overflow-hidden"> */}
        {/* Neural Network Background */}
        {/* <div className="absolute inset-0">
          <div
            className="absolute inset-0 opacity-30 dark:opacity-20"
            style={{
              background: `
                radial-gradient(circle at 20px 20px, rgba(245, 128, 37, 0.2) 3px, transparent 0),
                radial-gradient(circle at 40px 70px, rgba(245, 128, 37, 0.15) 3px, transparent 0)
              `,
              backgroundSize: '120px 120px',
              animation: 'patternShift 20s ease infinite',
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50 dark:from-white/50 dark:via-transparent dark:to-white/50"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <h1 className="text-7xl font-bold text-white dark:text-black mb-4">Officers</h1>
        </div>
      </div> */}

      {/* Timeline and Officers Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-5xl font-extrabold mb-12 text-center text-white dark:text-gray-900">Officers</h1>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-0 w-0.5 h-full bg-gray-700 dark:bg-gray-200"></div>

          {/* 2025 Officers Section */}
          <div className="mb-20">
            {/* Year Marker */}
            <div className="hidden md:block absolute left-[-10px] bg-princeton-orange rounded-full w-5 h-5"></div>
            <h2 className="md:ml-8 text-4xl font-bold text-white dark:text-black mb-12">Current Officers</h2>

            {/* Desktop Grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:ml-8">
              {officers2025.map((officer, index) => (
                <div
                  key={index}
                  className="group bg-gray-800 dark:bg-white backdrop-blur-sm rounded-xl p-6 
                    hover:bg-gray-700 dark:hover:bg-gray-100 transition-all transform hover:-translate-y-1
                    border border-gray-700 dark:border-gray-200 hover:border-princeton-orange/50
                    relative overflow-hidden shadow-lg"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-princeton-orange/0 to-princeton-orange/5 
                    opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative z-10">
                    <div className="aspect-square mb-6">
                      <Image
                        src={officer.image}
                        alt={officer.name}
                        width={400}
                        height={400}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <h3 className="text-2xl font-semibold text-white dark:text-black mb-2">{officer.name}</h3>
                    <h4 className="text-xl text-gray-300 dark:text-gray-600 mb-3">{officer.role}</h4>
                    <p className="text-gray-500 dark:text-gray-400 mb-4">{officer.description}</p>
                    {/* <a
                      href={officer.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-princeton-orange hover:text-princeton-orange-dark transition-colors"
                    >
                      LinkedIn Profile
                    </a> */}
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Vertical Scroll */}
            <div className="md:hidden space-y-6">
              {officers2025.map((officer, index) => (
                <div
                  key={index}
                  className="bg-gray-800 dark:bg-white backdrop-blur-sm rounded-xl p-6 
                    border border-gray-700 dark:border-gray-200"
                >
                  <div className="aspect-square mb-6">
                    <Image
                      src={officer.image}
                      alt={officer.name}
                      width={400}
                      height={400}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <h3 className="text-2xl font-semibold text-white dark:text-black mb-2">{officer.name}</h3>
                  <h4 className="text-xl text-gray-300 dark:text-gray-600 mb-3">{officer.role}</h4>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">{officer.description}</p>
                  {/* <a
                    href={officer.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-princeton-orange hover:text-princeton-orange-dark transition-colors"
                  >
                    LinkedIn Profile
                  </a> */}
                </div>
              ))}
            </div>
          </div>

          {/* 2024 Officers Section */}
          <div className="mb-20">
            {/* Year Marker */}
            <div className="hidden md:block absolute left-[-10px] bg-princeton-orange rounded-full w-5 h-5"></div>
            <h2 className="md:ml-8 text-4xl font-bold text-white dark:text-black mb-12">2024 Officers</h2>

            {/* Desktop Grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:ml-8">
              {officers2024.map((officer, index) => (
                <div
                  key={index}
                  className="group bg-gray-800 dark:bg-white backdrop-blur-sm rounded-xl p-6 
                    hover:bg-gray-700 dark:hover:bg-gray-100 transition-all transform hover:-translate-y-1
                    border border-gray-700 dark:border-gray-200 hover:border-princeton-orange/50
                    relative overflow-hidden shadow-lg"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-princeton-orange/0 to-princeton-orange/5 
                    opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative z-10">
                    <div className="aspect-w-1 aspect-h-1 mb-6">
                      <Image
                        src={officer.image}
                        alt={officer.name}
                        width={400}
                        height={400}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <h3 className="text-2xl font-semibold text-white dark:text-black mb-2">{officer.name}</h3>
                    <h4 className="text-xl text-gray-300 dark:text-gray-600 mb-3">{officer.role}</h4>
                    <p className="text-gray-500 dark:text-gray-400 mb-4">{officer.description}</p>
                    <a
                      href={officer.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-princeton-orange hover:text-princeton-orange-dark transition-colors"
                    >
                      LinkedIn Profile
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Vertical Scroll */}
            <div className="md:hidden space-y-6">
              {officers2024.map((officer, index) => (
                <div
                  key={index}
                  className="bg-gray-800 dark:bg-white backdrop-blur-sm rounded-xl p-6 
                    border border-gray-700 dark:border-gray-200"
                >
                  <div className="aspect-w-1 aspect-h-1 mb-6">
                    <Image
                      src={officer.image}
                      alt={officer.name}
                      width={400}
                      height={400}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <h3 className="text-2xl font-semibold text-white dark:text-black mb-2">{officer.name}</h3>
                  <h4 className="text-xl text-gray-300 dark:text-gray-600 mb-3">{officer.role}</h4>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">{officer.description}</p>
                  <a
                    href={officer.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-princeton-orange hover:text-princeton-orange-dark transition-colors"
                  >
                    LinkedIn Profile
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* 2023 Officers Section */}
          <div className="relative">
            {/* Year Marker */}
            <div className="hidden md:block absolute left-[-10px] bg-princeton-orange rounded-full w-5 h-5"></div>
            <h2 className="md:ml-8 text-4xl font-bold text-white dark:text-black mb-12">2023 Officers</h2>

            {/* Desktop Grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:ml-8">
              {officers2023.map((officer, index) => (
                <div
                  key={index}
                  className="group bg-gray-800 dark:bg-white backdrop-blur-sm rounded-xl p-6 
                    hover:bg-gray-700 dark:hover:bg-gray-100 transition-all
                    border border-gray-700 dark:border-gray-200
                    relative overflow-hidden shadow-lg"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-princeton-orange/0 to-princeton-orange/5 
                    opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative z-10">

                    <div className="aspect-square mb-6">
                      <Image
                        src={officer.image}
                        alt={officer.name}
                        width={400}
                        height={400}
                        className="w-full h-full object-cover object-top rounded-lg"
                      />
                    </div>
                    <h3 className="text-2xl font-semibold text-white dark:text-black mb-2">{officer.name}</h3>
                    <h4 className="text-xl text-gray-300 dark:text-gray-600 mb-3">{officer.role}</h4>
                    <p className="text-gray-500 dark:text-gray-400 mb-4">{officer.description}</p>
                    <a
                      href={officer.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-princeton-orange hover:text-princeton-orange-dark transition-colors"
                    >
                      LinkedIn Profile
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Vertical Scroll */}
            <div className="md:hidden space-y-6">
              {officers2023.map((officer, index) => (
                <div
                  key={index}
                  className="bg-gray-800 dark:bg-white backdrop-blur-sm rounded-xl p-6 
                    border border-gray-700 dark:border-gray-200"
                >
                  <div className="aspect-w-1 aspect-h-1 mb-6">
                    <Image
                      src={officer.image}
                      alt={officer.name}
                      width={400}
                      height={400}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <h3 className="text-2xl font-semibold text-white dark:text-black mb-2">{officer.name}</h3>
                  <h4 className="text-xl text-gray-300 dark:text-gray-600 mb-3">{officer.role}</h4>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">{officer.description}</p>
                  <a
                    href={officer.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-princeton-orange hover:text-princeton-orange-dark transition-colors"
                  >
                    LinkedIn Profile
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}