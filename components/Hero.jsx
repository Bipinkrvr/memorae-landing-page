"use client";
import React from 'react';
import { motion } from 'framer-motion';

// --- SVG Icons ---
const ChevronDownIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.74.46 3.42 1.34 4.97L2 22l5.35-1.42c1.47.8 3.12 1.25 4.69 1.25c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zM17.06 15.65c-.09.24-.56.46-.77.53c-.2.07-.45.07-.67.01c-.2-.07-.75-.28-.87-.49c-.12-.2-.25-.33-.34-.46c-.09-.13-.19-.24-.31-.35c-.12-.11-.27-.27-.56-.47c-.28-.19-.66-.5-.95-.69c-.29-.18-.28-.17-.4-.36c-.12-.19-.0-.36-.0-.5c.0-.14-.07-.21-.14-.36c-.07-.14-.49-1.2-.68-1.63c-.19-.43-.39-.36-.56-.36c-.18 0-.39-.02-.6-.02c-.2 0-.5.07-.7.31c-.18.23-.7.68-.7 1.63c0 .94.72 1.88.81 1.96c.09.09 1.4.29 1.61.2c.21-.09.65-.25.84-.46c.19-.2.32-.38.4-.53c.09-.15.25-.11.42-.04c.18.07 1.05.62 1.2.71c.15.09.28.14.36.21c.09.07.4.24.49.46c.09.2.09.38.07.56c-.02.18-.09.33-.18.46c-.09.13-.39.46-.56.63c-.16.17-.32.33-.49.46zM12.04 4.09c4.32 0 7.84 3.52 7.84 7.84c0 1.05-.22 2.06-.61 2.99l-.27.67l.11.11l.54.54c.14.14.14.38 0 .52l-2.43 2.43c-.14.14-.38.14-.52 0l-.54-.54l-.11-.11l-.67.27c-.93.39-1.94.61-2.99.61c-4.32 0-7.84-3.52-7.84-7.84C4.2 7.61 7.72 4.09 12.04 4.09z"/>
  </svg>
);

const TelegramIcon = () => (
  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.3 8.3L8.9 14.9c-.3.2-.5.1-.5-.2V9.8c0-.3.2-.5.5-.4l7.1-2.9c.3-.1.5 0 .5.3s-.2.5-.5.6zM9 16l-.8-2.9c-.1-.4-.4-.7-.7-.8l-2.9-.8c-.3-.1-.5-.1-.5.1s.1.4.3.6l3 2.2c.2.2.4.3.7.3h.1c.3 0 .6-.2.8-.5l1.6-4.5c.1-.3 0-.5-.3-.5s-.4.1-.5.3l-1.3 3.6z"/>
  </svg>
);

const GmailIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
  </svg>
);

// --- End SVG Icons ---

export default function Hero() {
  return (
    <div className="bg-gradient-to-br from-blue-100 to-purple-100 text-gray-900 min-h-screen relative overflow-hidden">
      {/* Background gradient circles */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob -z-10"></div>
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob [animation-delay:2s] -z-10"></div>
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob [animation-delay:4s] -z-10"></div>

      {/* Top Banner - BF20 discount */}
      <div className="bg-red-500 text-white text-center py-2 text-sm font-medium">
        BK20 - 20% OFF Black Friday. Valid until 12/25.
      </div>

      {/* Hero Content Area - Relative for positioning floating elements */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 text-center z-10">
        
        {/* --- Floating Elements for Desktop (lg and up) --- */}
        <div className="hidden lg:block"> {/* Hide these on small screens */}
          
          {/* Card 1: Reminder - Top Left */}
          <motion.div
            className="absolute top-32 left-4 xl:left-0 p-6 bg-white rounded-xl shadow-xl border-t-4 border-purple-500 text-left w-64 md:w-72"
            initial={{ x: -150, opacity: 0, rotate: -3 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 1, ease: "easeOut" }}
          >
            <p className="text-xs text-purple-600 font-semibold mb-2">REMINDER</p>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Call the dentist</h3>
            <p className="text-gray-600 text-sm mb-2">and make an appointment</p>
            <div className="flex justify-between items-center text-xs text-gray-500">
              <span>Monday, 26</span> {/* Updated to Monday, 26 */}
              <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full">8:00 AM</span>
            </div>
          </motion.div>

          {/* WhatsApp & Telegram Buttons - Below Reminder */}
          <motion.div
            className="absolute top-[26rem] left-8 xl:left-8 flex flex-col space-y-4"
            initial={{ x: -150, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.3, ease: "easeOut" }}
          >
            <a href="#" className="p-3 bg-white rounded-full shadow-lg text-green-500 hover:bg-gray-100 transition transform hover:scale-110">
              <WhatsAppIcon />
            </a>
            <a href="#" className="p-3 bg-white rounded-full shadow-lg text-blue-500 hover:bg-gray-100 transition transform hover:scale-110">
              <TelegramIcon />
            </a>
          </motion.div>

          {/* Card 2: Lists - Top Right */}
          <motion.div
            className="absolute top-32 right-4 xl:right-0 p-6 bg-white rounded-xl shadow-xl border-t-4 border-blue-500 text-left w-64 md:w-72"
            initial={{ x: 150, opacity: 0, rotate: 3 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 1.1, ease: "easeOut" }}
          >
            <p className="text-xs text-blue-600 font-semibold mb-2">LISTS</p>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Your pending tasks</h3>
            <ul className="space-y-1 text-gray-600 text-sm list-disc list-inside">
              <li>Walk Fido</li>
              <li>Do the grocery shopping</li>
              <li>Send a quote</li>
            </ul>
          </motion.div>

          {/* Card 3: Gmail Integration - Bottom Right */}
          <motion.div
            className="absolute bottom-8 right-8 xl:right-16 p-6 bg-white rounded-xl shadow-xl border-t-4 border-red-500 text-left w-64 md:w-72"
            initial={{ x: 150, opacity: 0, rotate: 5 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 1.4, ease: "easeOut" }}
          >
            <p className="text-xs text-red-600 font-semibold mb-2">COMING SOON</p>
            <div className="flex items-center mb-2">
              <GmailIcon className="w-6 h-6 text-red-500 mr-2" />
              <h3 className="text-lg font-bold text-gray-900">Memorae will arrive</h3>
            </div>
            <p className="text-gray-600 text-sm">in Gmail soon</p>
          </motion.div>
        </div>

        {/* --- Main Centered Content (Always visible) --- */}
        <div className="max-w-3xl mx-auto">
          {/* Star Rating & User Count */}
          <motion.div
            className="flex justify-center items-center text-yellow-500 mb-6 space-x-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279L12 18.896l-7.416 3.987 1.48-8.279L0 9.306l8.332-1.151L12 .587z" />
              </svg>
            ))}
            <span className="text-gray-700 text-lg font-semibold ml-2">4.8</span>
            <span className="text-gray-500 text-lg">| 60K+ users worldwide</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            className="text-4xl tracking-tight font-extrabold sm:text-5xl md:text-6xl lg:text-7xl leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            You are not designed
            <br />
            to remember everything.
            <span className="block text-purple-600 mt-2">Memorae is.</span>
          </motion.h1>

          {/* Call to Action Button */}
          <motion.div
            className="mt-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <a
              href="#"
              className="inline-flex items-center px-10 py-4 text-xl font-medium rounded-full text-white bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 shadow-lg transform transition-transform hover:scale-105"
            >
              Try for Free →
            </a>
          </motion.div>

          {/* Mascot */}
          <motion.div
            className="w-48 h-48 bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 rounded-full mx-auto mt-16 relative flex items-center justify-center shadow-xl"
            animate={{ y: [0, -15, 0], rotate: [0, 8, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="absolute flex space-x-5">
              <div className="w-5 h-5 bg-white rounded-full"></div>
              <div className="w-5 h-5 bg-white rounded-full"></div>
            </div>
            <div className="absolute w-12 h-6 border-b-4 border-white rounded-bl-full rounded-br-full top-3/4 -translate-y-1/2"></div>
            <div className="absolute w-2 h-2 bg-white rounded-full opacity-70 top-1/4 left-1/4 animate-pulse"></div>
            <div className="absolute w-1 h-1 bg-white rounded-full opacity-70 bottom-1/3 right-1/4 animate-pulse [animation-delay:0.5s]"></div>
          </motion.div>
        </div>

        {/* --- Mobile Stacked Elements (Visible on small screens, hidden on lg) --- */}
        <div className="lg:hidden mt-20 pb-16 space-y-8 max-w-sm mx-auto px-4 sm:px-6">
          
          {/* Mobile Card 1: Reminder */}
          <motion.div
            className="p-6 bg-white rounded-xl shadow-xl border-t-4 border-purple-500 text-left w-full"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-xs text-purple-600 font-semibold mb-2">REMINDER</p>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Call the dentist</h3>
            <p className="text-gray-600 text-sm mb-2">and make an appointment</p>
            <div className="flex justify-between items-center text-xs text-gray-500">
              <span>Monday, 26</span>
              <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full">8:00 AM</span>
            </div>
          </motion.div>

          {/* Mobile Card 2: Lists */}
          <motion.div
            className="p-6 bg-white rounded-xl shadow-xl border-t-4 border-blue-500 text-left w-full"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className="text-xs text-blue-600 font-semibold mb-2">LISTS</p>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Your pending tasks</h3>
            <ul className="space-y-1 text-gray-600 text-sm list-disc list-inside">
              <li>Walk Fido</li>
              <li>Do the grocery shopping</li>
              <li>Send a quote</li>
            </ul>
          </motion.div>

          {/* Mobile Card 3: Gmail Integration */}
          <motion.div
            className="p-6 bg-white rounded-xl shadow-xl border-t-4 border-red-500 text-left w-full"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <p className="text-xs text-red-600 font-semibold mb-2">COMING SOON</p>
            <div className="flex items-center mb-2">
              <GmailIcon className="w-6 h-6 text-red-500 mr-2" />
              <h3 className="text-lg font-bold text-gray-900">Memorae will arrive</h3>
            </div>
            <p className="text-gray-600 text-sm">in Gmail soon</p>
          </motion.div>

          {/* Mobile Icon Buttons */}
          <motion.div
            className="flex justify-center space-x-4"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <a href="#" className="p-4 bg-white rounded-full shadow-lg text-green-500 hover:bg-gray-100 transition">
              <WhatsAppIcon />
            </a>
            <a href="#" className="p-4 bg-white rounded-full shadow-lg text-blue-500 hover:bg-gray-100 transition">
              <TelegramIcon />
            </a>
          </motion.div>
        </div>

      </div>
    </div>
  );
}