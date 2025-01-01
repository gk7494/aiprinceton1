'use client';

import StudentLectureCard from '../components/StudentLectureCard';
import FacultyLectureCard from '../components/FacultyLectureCard';
import Link from 'next/link';

export default function EventsPage() {
  const studentLectures = [
    { 
      id: "student-lecture-1",
      title: "Student Lecture 1", 
      date: "March 10, 2023", 
      description: "Description of student lecture 1.",
      speaker: "John Doe",
      location: "Friend Center 101"
    },
    { 
      id: "student-lecture-2",
      title: "Student Lecture 2", 
      date: "April 15, 2023", 
      description: "Description of student lecture 2.",
      speaker: "Jane Smith",
      location: "Computer Science Building 104"
    },
  ];

  const facultyLectures = [
    { 
      id: "faculty-lecture-1",
      title: "Faculty Lecture 1", 
      date: "March 20, 2023", 
      description: "Description of faculty lecture 1.",
      speaker: "Prof. Alice Johnson",
      location: "Friend Center 006"
    },
    { 
      id: "faculty-lecture-2",
      title: "Faculty Lecture 2", 
      date: "April 25, 2023", 
      description: "Description of faculty lecture 2.",
      speaker: "Prof. Bob Wilson",
      location: "Computer Science Building 105"
    },
  ];

  return (
    <main className="min-h-screen bg-gray-900 dark:bg-white">
      {/* Neural network background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-black dark:from-white dark:via-gray-100 dark:to-white opacity-80" />
      </div>

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-white dark:text-gray-900 mb-16">
            Events Timeline
          </h1>

          <div className="max-w-4xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-[40px] sm:left-[60px] h-full w-0.5 bg-princeton-orange opacity-30"></div>

            <div className="space-y-16">
              {/* Student Lectures Section */}
              <div>
                <h2 className="text-3xl font-semibold text-white dark:text-gray-900 mb-8 pl-24 sm:pl-32">
                  Student Lectures
                </h2>
                <div className="space-y-12">
                  {studentLectures.map((lecture, index) => (
                    <div key={index} className="relative pl-24 sm:pl-32">
                      {/* Timeline dot with white border */}
                      <div className="absolute left-[38px] sm:left-[54px] top-1/2 transform -translate-y-1/2">
                        <div className="w-4 h-4 bg-princeton-orange rounded-full ring-4 ring-black dark:ring-white"></div>
                      </div>
                      
                      <Link href={`/events/${lecture.id}`} className="block w-full sm:w-[calc(100%-32px)]">
                        <div className="group bg-black/30 dark:bg-white/30 backdrop-blur-sm rounded-xl p-6 
                          hover:bg-black/40 dark:hover:bg-white/40 transition-all transform hover:-translate-y-1
                          border border-gray-700/50 dark:border-gray-200/50 hover:border-princeton-orange/50
                          cursor-pointer">
                          <h3 className="text-xl font-semibold text-white dark:text-gray-900 mb-2">{lecture.title}</h3>
                          <p className="text-princeton-orange font-medium mb-2">{lecture.date}</p>
                          <p className="text-gray-300 dark:text-gray-700 mb-4">{lecture.description}</p>
                          <div className="text-sm text-gray-400 dark:text-gray-600">
                            <p>Speaker: {lecture.speaker}</p>
                            <p>Location: {lecture.location}</p>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Faculty Lectures Section */}
              <div>
                <h2 className="text-3xl font-semibold text-white dark:text-gray-900 mb-8 pl-24 sm:pl-32">
                  Faculty Lectures
                </h2>
                <div className="space-y-12">
                  {facultyLectures.map((lecture, index) => (
                    <div key={index} className="relative pl-24 sm:pl-32">
                      {/* Timeline dot with white border */}
                      <div className="absolute left-[38px] sm:left-[54px] top-1/2 transform -translate-y-1/2">
                        <div className="w-4 h-4 bg-princeton-orange rounded-full ring-4 ring-black dark:ring-white"></div>
                      </div>
                      
                      <Link href={`/events/${lecture.id}`} className="block w-full sm:w-[calc(100%-32px)]">
                        <div className="group bg-black/30 dark:bg-white/30 backdrop-blur-sm rounded-xl p-6 
                          hover:bg-black/40 dark:hover:bg-white/40 transition-all transform hover:-translate-y-1
                          border border-gray-700/50 dark:border-gray-200/50 hover:border-princeton-orange/50
                          cursor-pointer">
                          <h3 className="text-xl font-semibold text-white dark:text-gray-900 mb-2">{lecture.title}</h3>
                          <p className="text-princeton-orange font-medium mb-2">{lecture.date}</p>
                          <p className="text-gray-300 dark:text-gray-700 mb-4">{lecture.description}</p>
                          <div className="text-sm text-gray-400 dark:text-gray-600">
                            <p>Speaker: {lecture.speaker}</p>
                            <p>Location: {lecture.location}</p>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}