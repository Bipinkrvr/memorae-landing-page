"use client";
import React from 'react';
import { motion } from 'framer-motion';

// This is the reusable component for the floating tags
// It now accepts 'extraClasses' for positioning
const FeatureTag = ({ text, delay, extraClasses = "" }) => {
  return (
    <motion.div
      // We add ${extraClasses} to combine default classes with new ones
      className={`bg-purple-100 rounded-lg py-2 px-4 shadow-sm text-sm text-center ${extraClasses}`}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, delay: delay }}
    >
      {/* This span creates the colorful gradient text */}
      <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text font-semibold">
        {text}
      </span>
    </motion.div>
  );
};

// Define all features with their position classes and delays
// These positions are for 'lg' (desktop) screens
const features = [
  // Left Side
  { 
    text: 'No more mental lists', 
    delay: 0.1, 
    position: 'lg:absolute lg:top-16 lg:left-0 xl:left-24 lg:w-48' 
  },
  { 
    text: 'No more post-its on the mirror', 
    delay: 0.2, 
    position: 'lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:left-0 lg:w-48' 
  },
  { 
    text: 'No more missed deadlines', 
    delay: 0.3, 
    position: 'lg:absolute lg:bottom-16 lg:left-0 xl:left-24 lg:w-48' 
  },
  // Right Side
  { 
    text: 'No more missed appointments', 
    delay: 0.1, 
    position: 'lg:absolute lg:top-16 lg:right-0 xl:right-24 lg:w-48' 
  },
  { 
    text: 'No more dead plants', 
    delay: 0.2, 
    position: 'lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:right-0 lg:w-48' 
  },
  { 
    text: 'No more reminders on napkins', 
    delay: 0.3, 
    position: 'lg:absolute lg:bottom-16 lg:right-0 xl:right-24 lg:w-48' 
  },
];

// This is the main component you export
export default function PhoneDemo() {
  return (
    <section className="bg-white py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/*
          This 'div' is 'relative' on large screens (lg:) to act as the
          positioning anchor for the 'absolute' tags.
        */}
        <div className="lg:relative">
        
          {/* Phone Mockup - Stays in the center */}
          <motion.div
            className="relative max-w-sm mx-auto bg-gray-900 rounded-[60px] border-[14px] border-gray-900 shadow-2xl"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -ml-[70px] w-[140px] h-[30px] bg-gray-900 rounded-b-xl z-10"></div>
            
            {/* Screen */}
            <div className="w-full h-[600px] bg-gradient-to-br from-purple-300 to-blue-200 rounded-[46px] p-8 flex flex-col justify-center items-center overflow-hidden">
              
              {/* Mascot */}
              <motion.div
                className="w-32 h-32 bg-gradient-to-br from-purple-500 to-blue-400 rounded-full flex items-center justify-center shadow-lg"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              </motion.div>
              
              {/* Text on Screen */}
              <p className="mt-4 text-xl font-medium text-gray-900 text-center">
                You're not making a mess of yourself; you're trying to do it all yourself.
              </p>
            </div>
          </motion.div>

          {/*
            Desktop-Only Tags (Absolute Positioned)
            This 'div' is hidden on mobile ('hidden') and shown on desktop ('lg:block').
          */}
          <div className="hidden lg:block">
            {features.map((feature) => (
              <FeatureTag 
                key={feature.text} 
                text={feature.text} 
                delay={feature.delay} 
                extraClasses={feature.position} // Pass in the position classes
              />
            ))}
          </div>
          
          {/*
            Mobile-Only Tags (Stacked Vertically)
            This 'div' is shown on mobile and hidden on desktop ('lg:hidden').
          */}
          <div className="lg:hidden mt-16 space-y-6 max-w-sm mx-auto">
            {features.map((feature, index) => (
              <FeatureTag 
                key={feature.text} 
                text={feature.text} 
                // Use a simple index delay for the mobile view
                delay={index * 0.1} 
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}