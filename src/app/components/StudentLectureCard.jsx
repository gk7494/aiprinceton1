'use client';

export default function StudentLectureCard({ title, date, description }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md mb-4">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">{date}</p>
      <p className="mt-2 text-gray-700 dark:text-gray-300">{description}</p>
    </div>
  );
}