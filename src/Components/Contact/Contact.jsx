import React from 'react'

export default function Contact() {
  return (
    <section className="bg-blue-500 m-[10px] rounded-xl p-[20px] min-h-screen flex flex-col justify-center items-center text-white">
      <h1 className="text-4xl font-bold mb-6 text-center">
        Get in Touch
      </h1>
      <p className="text-center max-w-xl mb-6">
        Have questions or want to work together? Send us a message and we'll get back to you soon.
      </p>

      <form className="w-full max-w-md flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 rounded-md text-blue-900 font-medium"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="p-3 rounded-md text-blue-900 font-medium"
        />
        <textarea
          rows="4"
          placeholder="Your Message"
          className="p-3 rounded-md text-blue-900 font-medium resize-none"
        />
        <button
          type="submit"
          className="bg-white text-blue-600 font-semibold py-3 "
        >
          Send Message
        </button>
      </form>
    </section>
  )
}