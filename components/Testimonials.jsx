// components/Testimonials.jsx
"use client"
import React from 'react';
import { motion } from 'framer-motion';

// (Matches screenshot 9481cd87...jpg)
const StarIcon = () => (
  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.54-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
  </svg>
);
const testimonials = [
  { name: 'Christopher Fox', role: 'Founder', quote: '"Without a doubt, it\'s the best tool I\'ve subscribed to this year. Keep up the good work!"', title: 'Tool of the year' },
  { name: 'Robbie Lockie', role: 'Founder', quote: '"I have ADHD and this tool has completely changed my life. It\'s like having a second brain!"', title: 'Game-changer' },
  { name: 'Yukari Aotani', role: 'Violinist', quote: '"Thanks to Memorae! It\'s something that has changed my life and saved it. Yesterday I discovered the friend reminders feature and it was like: woooooow!"', title: 'It\'s a lifesaver' },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-purple-600">60k+ people</h2>
          <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            they have forgotten to forget
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="bg-gray-50 p-6 rounded-2xl shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">{testimonial.title}</h3>
              <blockquote className="mt-2 text-gray-500">
                <p>{testimonial.quote}</p>
              </blockquote>
              <div className="mt-4">
                <div className="font-medium text-gray-900">{testimonial.name}</div>
                <div className="text-sm text-gray-500">{testimonial.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}