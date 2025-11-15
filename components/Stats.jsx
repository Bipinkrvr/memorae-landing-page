"use client"
import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';

// --- Animated Arrow Icon ---
// This component displays an arrow that pulses and fades
const AnimatedArrowIcon = () => (
  <motion.div
    className="text-purple-600 mr-1"
    // Animate the arrow's vertical position and opacity
    animate={{ y: [0, -5, 0], opacity: [1, 0.5, 1] }}
    transition={{
      duration: 1.2,
      repeat: Infinity,
      ease: "easeInOut"
    }}
  >
    <svg 
      className="w-6 h-6" 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  </motion.div>
);

// --- Individual Stat Item Component ---
// This component handles the count-up logic for a single stat
const StatItem = ({ stat }) => {
  // 1. Parse the string value into a number
  const numericValue = parseInt(stat.value.replace(/[+,]/g, ''));
  const prefix = stat.value.startsWith('+') ? '+' : '';

  // 2. Set up Framer Motion values
  // count is the motion value that will be animated
  const count = useMotionValue(0);
  // rounded transforms the count into an integer
  const rounded = useTransform(count, (latest) => Math.round(latest));
  // formatted transforms the integer into a string (e.g., 5,000,000)
  const formatted = useTransform(rounded, (latest) => 
    prefix + latest.toLocaleString('en-US')
  );

  // 3. Set up state to show/hide the arrow
  const [isAnimating, setIsAnimating] = useState(false);

  // 4. Set up InView trigger
  const ref = useRef(null);
  // Trigger animation when the element is 100px from the bottom of the viewport
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  // 5. Start animation when in view
  useEffect(() => {
    if (isInView) {
      setIsAnimating(true); // Show the arrow
      const controls = animate(count, numericValue, {
        duration: 2.5, // Animation duration
        delay: 0.1,    // Initial delay
        ease: "easeOut",
        onComplete: () => {
          setIsAnimating(false); // Hide the arrow on complete
        }
      });
      // Return a cleanup function to stop the animation
      return () => controls.stop();
    }
  }, [isInView, count, numericValue, stat.label]);

  return (
    <motion.div
      ref={ref} // Attach the ref for inView tracking
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5 }}
    >
      {/* This div holds the number and arrow. 
        h-14 sets a fixed height to prevent layout shift when the arrow disappears.
      */}
      <div className="text-4xl font-extrabold text-purple-600 flex justify-center items-center h-14">
        {/* Conditionally render the arrow */}
        {isAnimating && <AnimatedArrowIcon />}
        {/* The motion.span reads directly from the formatted motion value */}
        <motion.span>{formatted}</motion.span>
      </div>
      <div className="mt-2 text-sm text-gray-500">{stat.label}</div>
    </motion.div>
  );
};

// --- Main Stats Component ---
const stats = [
  { value: '+60,000', label: 'people already living with a peaceful mind' },
  { value: '+45', label: 'countries' },
  { value: '+5,000,000', label: 'reminders sent' },
  { value: '+100', label: 'languages' },
];

export default function Stats() {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12"> {/* Increased margin-bottom */}
          <h2 className="text-3xl font-extrabold text-gray-900">
            Your head can't take it any more. Luckily, now you have help.
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Map over the stats and render the new StatItem component */}
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}