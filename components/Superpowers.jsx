"use client"
import React from 'react';
import { motion } from 'framer-motion';

// (Matches screenshot 616e916c...jpg)
const Bubble = ({ text, from }) => (
// ... existing code ...
  <div className={`text-sm py-1.5 px-3 rounded-2xl max-w-full ${from === 'user' ? 'bg-white text-gray-900' : 'bg-gray-700 text-white'}`}>
    {text}
  </div>
);

const features = [
// ... existing code ...
  { title: 'Notes that get lost', user: 'Remind me: add Stranger Things...', bot: 'Added "Stranger Things" to your Watch List.', color: 'border-blue-400' },
  { title: 'All your calendars in one chat', user: 'Cancel all events after Thursday...', bot: 'Cancelled "Dinner" and "Team Sync".', color: 'border-pink-400' },
  { title: 'Voice notes that become tasks', user: '[Audio: 8 seconds]', bot: 'Transcribed: "Buy milk..."', color: 'border-purple-400' },
  { title: 'Unlimited automatic reminders', user: 'Remind me to meditate...', bot: 'OK. I\'ll remind you tomorrow.', color: 'border-yellow-400' },
];

export default function Superpowers() {
  return (
    <section id="superpowers" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold">Superpowers for people who can't do it all</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              // Added a base shadow-lg for the hover effect
              className={`bg-gray-800 p-6 rounded-2xl border-t-4 ${feature.color} shadow-lg`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              // Added the whileHover animation
              whileHover={{
                scale: 1.05, // Scale the card up by 5%
                y: -8,         // Lift the card up by 8 pixels
                transition: { duration: 0.2 } // Make the hover animation quick
              }}
            >
              <h3 className="font-semibold text-lg mb-4">{feature.title}</h3>
              <div className="space-y-2 flex flex-col">
                <Bubble from="user" text={feature.user} />
                <Bubble from="bot" text={feature.bot} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}