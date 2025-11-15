"use client";
import React, { useState } from 'react';
// import Link from 'next/link'; // Removed this line to fix the error

// (Same as before, matches screenshot 1af720b7...jpg)
const MenuIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
  </svg>
);
const CloseIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { name: 'Superpowers', href: '#superpowers' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    // Enhanced blur and slightly more transparent background
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-lg shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            {/* Replaced Link with <a> */}
            <a href="/" className="text-2xl font-bold">
              {/* Added gradient text to the logo */}
              <span className="bg-gradient-to-r from-purple-600 to-blue-500 text-transparent bg-clip-text">
                Memorae
              </span>
            </a>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-8">
            {navLinks.map((link) => (
              // Replaced Link with <a>
              <a
                key={link.name}
                href={link.href}
                // Added colorful hover effect and larger text
                className="text-gray-700 hover:text-purple-600 transition-colors duration-200 text-base font-medium"
              >
                {link.name}
              </a>
            ))}
            {/* Matched the button to the gradient style from Hero.jsx */}
            <a
              href="#"
              className="ml-4 inline-flex items-center px-6 py-2 text-base font-medium rounded-full text-white bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 shadow transform transition-transform duration-200 hover:scale-105"
            >
              Try for Free
            </a>
          </div>
          <div className="-mr-2 flex items-center sm:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-purple-600 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? CloseIcon : MenuIcon}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu - applied matching styles */}
      {isOpen && (
        <div className="sm:hidden bg-white" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              // Replaced Link with <a> and kept onClick
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                // Added colorful hover for mobile
                className="text-gray-700 hover:text-purple-600 hover:bg-purple-50 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pb-3 px-3">
            {/* Added matching gradient button for mobile */}
            <a
              href="#"
              className="w-full inline-flex items-center justify-center px-4 py-2 text-base font-medium rounded-full text-white bg-gradient-to-r from-purple-600 to-blue-500 shadow-md hover:scale-105 transform transition-transform duration-200"
            >
              Try for Free
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}