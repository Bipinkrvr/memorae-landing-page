"use client"
import React from 'react';
import { motion } from 'framer-motion';


const Bubble = ({ text, from, time }) => (
  <div className={`flex ${from === 'user' ? 'justify-end' : 'justify-start'} mb-2`}>
    <div className={`relative rounded-lg py-2 px-3 max-w-xs ${from === 'user' ? 'bg-green-200 text-gray-900' : 'bg-white text-gray-900 shadow-sm'}`}>
      {text}
      <span className="absolute bottom-1 right-2 text-[10px] text-gray-500">{time}</span>
    </div>
  </div>
);

export default function ChatDemo() {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Text Content - Now in separate boxes */}
          <div className="space-y-8">
            
            <motion.div 
              className="bg-white rounded-xl shadow-lg p-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="text-2xl font-bold text-gray-900">Capture, organize, remember, and act, all in one place.</h3>
              <p className="mt-2 text-gray-800">Memorae transforms your scattered thoughts into structured memories that help you take action, focus, and ultimately feel relief.</p>
            </motion.div>
            
            <motion.div 
              className="bg-white rounded-xl shadow-lg p-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h4 className="text-lg font-semibold text-gray-900">Organize automatically</h4>
              <p className="mt-1 text-gray-800">Your ideas, links, and conversations are grouped by context, people, and intent.</p>
            </motion.div>
            
            <motion.div 
              className="bg-white rounded-xl shadow-lg p-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h4 className="text-lg font-semibold text-gray-900">Recover without searching</h4>
              {/* Changed text-gray-500 to text-gray-800 */}
              <p className="mt-1 text-gray-800">Tell Memorae what you want to retrieve. Memorae finds and displays the correct memory instantly.</p>
            </motion.div>
            
          </div>

          {/* Chat Mockup */}
          <motion.div 
            className="bg-white rounded-xl shadow-2xl overflow-hidden"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-100 p-3 flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">M</div>
              <div>
                <div className="font-semibold text-gray-900">Memorae</div>
                {/* Changed text-gray-500 to text-gray-700 */}
                <div className="text-sm text-gray-700">Online</div>
              </div>
            </div>
            <div className="p-4 h-96 overflow-y-auto space-y-2 bg-gray-50" style={{ backgroundImage: "url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-601610217500.png')" }}>
              <Bubble from="bot" text="I've grouped everything under Q4 Campaigns. It's now next to your Black Friday notes 😊" time="11:20 AM" />
              <Bubble from="user" text="What was the link to the meeting with the design team?" time="11:20 AM" />
              <Bubble from="bot" text="Here it is: meet.google.com/design. Remember, the meeting is next Monday at 10:30." time="11:20 AM" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}