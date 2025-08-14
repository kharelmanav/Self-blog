import React from 'react'

export default function Home() {
  return (
    <section className="bg-blue-500 m-2 sm:m-6 md:m-10 rounded-xl p-6 sm:p-12 md:p-20 min-h-screen flex flex-col justify-center items-center text-white">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-center">
        Welcome to My Blog
      </h1>
      <p className="text-center max-w-xl mb-6 text-sm sm:text-base md:text-lg">
        Discover amazing articles, tutorials, and stories about technology, coding, and digital trends.
        Stay updated and grow your skills with us.
      </p>
      <button className="bg-white text-blue-600 font-semibold px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 rounded-md shadow-md hover:bg-gray-100 transition">
        Explore Articles
      </button>
    </section>
  )
}
