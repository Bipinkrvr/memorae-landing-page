"use client"
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Updated the data structure to include answers
const faqs = [
  {
    q: 'What is Memorae and how can it help me?',
    a: 'Memorae is a smart memory assistant that integrates with your existing apps (like WhatsApp). It helps you capture, organize, and get reminders for all the thoughts, tasks, and links you forget, giving you peace of mind.',
  },
  {
    q: 'What types of reminders and features does Memorae offer?',
    a: 'Memorae offers one-time, recurring, and context-based reminders. It can also transcribe voice notes, save links with context, and automatically categorize your tasks.',
  },
  {
    q: 'Can I set recurring reminders?',
    a: 'Yes! You can easily set recurring reminders by simply telling Memorae "remind me every Tuesday" or "remind me on the 15th of every month".',
  },
  {
    q: 'Does Memorae spy on me or can I sleep peacefully knowing my data is safe?',
    a: 'You can sleep peacefully. We don\'t "spy" on you. We only process the messages you explicitly send to us. Your data is encrypted, secure, and is never sold or used for advertising.',
  },
  {
    q: 'How does Memorae protect my privacy and data security?',
    a: 'We use industry-standard encryption for data at rest and in transit. Access to your data is strictly controlled, and we are fully compliant with modern privacy regulations.',
  },
  {
    q: 'What advantages does Memorae offer compared to other tools?',
    a: 'The biggest advantage is that Memorae works where you work. There is no new app to download. By integrating with chat apps, it removes all friction, making it 10x faster to capture a thought than opening a separate to-do list app.',
  },
];

// Updated Chevron icon to animate based on an 'isOpen' prop and changed color
const ChevronDownIcon = ({ isOpen }) => (
  <motion.svg
    className="w-6 h-6 text-purple-600" // Changed size and color
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    animate={{ rotate: isOpen ? 180 : 0 }}
    transition={{ duration: 0.3 }}
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </motion.svg>
);

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="bg-gradient-to-br from-purple-50 to-blue-50 py-16 sm:py-24"> {/* Colorful background gradient */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12"> {/* Increased margin-bottom */}
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl leading-tight"> {/* Bolder and tighter leading */}
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-gray-700 max-w-xl mx-auto"> {/* Darker text, limited width */}
            Have questions? We answer them here to help you get started with Memorae.
          </p>
        </div>
        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="rounded-xl shadow-md overflow-hidden bg-white border border-gray-100" // White background, border, shadow
              whileHover={{ scale: 1.01, boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }} // Subtle lift and shadow on hover
              transition={{ duration: 0.2 }}
            >
              {/* Header with gradient on active state */}
              <motion.div
                className={`flex justify-between items-center p-6 cursor-pointer transition-colors duration-300 ${
                  openIndex === index ? 'bg-gradient-to-r from-purple-100 to-blue-100' : 'hover:bg-gray-50'
                }`}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className={`text-lg font-semibold ${openIndex === index ? 'text-purple-700' : 'text-gray-800'}`}> {/* Text color change */}
                  {faq.q}
                </h3>
                <ChevronDownIcon isOpen={openIndex === index} />
              </motion.div>

              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    key="content"
                    initial="collapsed"
                    animate="open"
                    exit="collapsed"
                    variants={{
                      open: { opacity: 1, height: 'auto', y: 0, paddingBottom: '24px' }, // More padding
                      collapsed: { opacity: 0, height: 0, y: -10, paddingBottom: '0px' }
                    }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="px-6"
                  >
                    <p className="text-gray-700 leading-relaxed">{faq.a}</p> {/* Darker text, better leading */}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}