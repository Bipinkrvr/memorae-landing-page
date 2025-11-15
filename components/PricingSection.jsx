// components/PricingSection.jsx
"use client"
import React from 'react';

// (Matches screenshot fe7b3289...jpg)
const CheckIcon = () => (
  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
  </svg>
);

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-gray-900 text-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold">
            Your chaos, your plan
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Choose how you want Memorae to help you don't lose your head.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Plan 1: Pro */}
          <div className="bg-gray-800 rounded-3xl p-8 border border-gray-700">
            <h3 className="text-2xl font-semibold">Pro</h3>
            <p className="mt-4">
              <span className="text-4xl font-extrabold">$2.99</span>
              <span className="text-base font-medium text-gray-400"> / mo</span>
            </p>
            <a href="#" className="mt-6 block w-full bg-blue-500 rounded-full py-3 text-sm font-semibold text-center hover:bg-blue-600">
              Try for Free
            </a>
            <ul className="mt-6 space-y-3">
              <li className="flex space-x-3"><CheckIcon /><span className="text-sm text-gray-300">Unlimited reminders</span></li>
            </ul>
          </div>
          {/* Plan 2: Supernova (Featured) */}
          <div className="bg-gray-800 rounded-3xl p-8 border-2 border-purple-500 shadow-2xl relative">
            <div className="absolute top-0 -mt-3 w-full text-center">
              <span className="inline-block bg-purple-500 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">
                Most Popular
              </span>
            </div>
            <h3 className="text-2xl font-semibold">Supernova</h3>
            <p className="mt-4">
              <span className="text-4xl font-extrabold">$8.99</span>
              <span className="text-base font-medium text-gray-400"> / mo</span>
            </p>
            <a href="#" className="mt-6 block w-full bg-purple-600 text-white rounded-full py-3 text-sm font-semibold text-center hover:bg-purple-700">
              Try for Free
            </a>
            <ul className="mt-6 space-y-3">
              <li className="flex space-x-3"><CheckIcon /><span className="text-sm text-gray-300">All features in Pro</span></li>
              <li className="flex space-x-3"><CheckIcon /><span className="text-sm text-gray-300">Friend-to-friend reminders</span></li>
            </ul>
          </div>
          {/* Plan 3: Lifetime */}
          <div className="bg-gray-800 rounded-3xl p-8 border border-gray-700">
            <h3 className="text-2xl font-semibold">Lifetime</h3>
            <p className="mt-4">
              <span className="text-4xl font-extrabold">$199.00</span>
              <span className="text-base font-medium text-gray-400"> one-time</span>
            </p>
            <a href="#" className="mt-6 block w-full bg-orange-500 text-white rounded-full py-3 text-sm font-semibold text-center hover:bg-orange-600">
              Activate Now
            </a>
            <ul className="mt-6 space-y-3">
              <li className="flex space-x-3"><CheckIcon /><span className="text-sm text-gray-300">All features in Supernova</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}