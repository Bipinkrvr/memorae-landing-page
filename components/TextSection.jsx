"use client";
import React from 'react';
import { motion } from 'framer-motion';

// --- Small SVG Icons  ---
const BrainIcon = () => (
  <svg className="inline-block w-8 h-8 text-pink-500 mx-1" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM15 9c-.83 0-1.5-.67-1.5-1.5S14.17 6 15 6s1.5.67 1.5 1.5S15.83 9 15 9zm-6 0c-.83 0-1.5-.67-1.5-1.5S8.17 6 9 6s1.5.67 1.5 1.5S9.83 9 9 9zm3 6c-2.21 0-4-1.79-4-4h2c0 1.1.9 2 2 2s2-.9 2-2h2c0 2.21-1.79 4-4 4z"/>
  </svg>
);

const DocumentIcon = () => (
  <svg className="inline-block w-8 h-8 text-yellow-500 mx-1" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm-2 16H9c-.55 0-1-.45-1-1s.45-1 1-1h3c.55 0 1 .45 1 1s-.45 1-1 1zm4-4H9c-.55 0-1-.45-1-1s.45-1 1-1h7c.55 0 1 .45 1 1s-.45 1-1 1zm0-4H9c-.55 0-1-.45-1-1s.45-1 1-1h7c.55 0 1 .45 1 1s-.45 1-1 1z"/>
  </svg>
);

const PenIcon = () => (
  <svg className="inline-block w-8 h-8 text-blue-500 mx-1" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83l3.75 3.75l1.83-1.83z"/>
  </svg>
);

const SparkleIcon = () => (
  <svg className="inline-block w-8 h-8 text-purple-400 mx-1" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
  </svg>
);
// --- End SVG Icons ---


export default function TextSection() {
  return (
    <section className="bg-white py-24 sm:py-32 relative overflow-hidden">
      {/* Background colorful elements - positioned more dynamically */}
      <motion.div
        className="absolute top-10 left-10 w-24 h-24 bg-purple-300 rounded-full opacity-30 blur-lg"
        animate={{ x: [0, 20, 0], y: [0, -10, 0], rotate: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>
      <motion.div
        className="absolute bottom-20 right-10 w-32 h-32 bg-yellow-300 rounded-lg opacity-30 blur-lg"
        animate={{ x: [0, -20, 0], y: [0, 10, 0], rotate: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      ></motion.div>
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-blue-300 rounded-full opacity-20 blur-xl"
        animate={{ scale: [1, 1.1, 1], rotate: [0, 45, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      ></motion.div>


      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"> {/* z-10 to keep text above blobs */}
        
        <div className="space-y-16"> {/* Increased space between paragraphs */}
          
          <motion.p
            className="text-3xl sm:text-4xl text-gray-800 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
          >
            You normalized living with your head <BrainIcon /> about to explode. And you don't even notice anymore.
          </motion.p>
          
          <motion.p
            className="text-3xl sm:text-4xl text-gray-800 leading-relaxed font-extrabold"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            There's always something pending. Something you forget. Something you should be doing right now
            <span className="block text-purple-600 mt-2">...but you don't know what.</span> {/* Block for better readability */}
          </motion.p>
          
          <motion.p
            className="text-3xl sm:text-4xl text-gray-800 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            You jot down <DocumentIcon /> things so you won't forget them. But you end up forgetting why you wrote
            them. And you start again. Over and over. As if organization were the goal, not the
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-red-500 underline decoration-2 decoration-pink-500"> solution</span>
            <PenIcon />.
          </motion.p>
          
          <motion.p
            className="text-3xl sm:text-4xl text-gray-800 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Until you decide to let go. And someone appears
            who doesn't complicate you, they just stay. And they give you back something you lost a long
            time ago: <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 font-extrabold">peace of mind.</span> <SparkleIcon />
          </motion.p>
        </div>
        
      </div>
    </section>
  );
}