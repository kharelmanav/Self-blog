import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram, faLinkedin, faFacebook } from '@fortawesome/free-brands-svg-icons'

export default function Footer() {
  return (
    <footer className="bg-blue-700 text-white p-[20px] m-[10px] md:px-12 rounded-t-2xl shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Contact Info */}
        <div className="text-center md:text-left">
          <h2 className="text-lg font-semibold mb-1 p-l-[5px]">Contact</h2>
          <a
            href="tel:9862425182"
            className="text-base hover:underline hover:text-gray-300 transition"
          >
             9862425182
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-6 text-xl">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:text-pink-400 transition transform hover:scale-110"
          >
            <FontAwesomeIcon icon={faInstagram} />
          </a>

          <a
            href="https://linkedin.com/in"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-blue-400 transition transform hover:scale-110"
          >
            <FontAwesomeIcon icon={faLinkedin} />
          </a>

          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="hover:text-blue-600 transition transform hover:scale-110"
          >
            <FontAwesomeIcon icon={faFacebook} />
          </a>
        </div>
      </div>
    </footer>
  )
}
