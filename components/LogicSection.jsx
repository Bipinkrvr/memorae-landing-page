import React from 'react';

// (Matches screenshot 95cd811f...jpg)
export default function LogicSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="bg-gray-50 rounded-2xl p-8 space-y-6">
            <div className="bg-white p-3 rounded-lg shadow-sm text-sm text-gray-900">
              Remember to send the report to your boss today before 4:00 PM.
            </div>
            <h3 className="text-3xl font-bold text-gray-900">Forgetfulness is our enemy</h3>
            {/* Changed text-gray-500 to text-gray-800 */}
            <p className="text-gray-800">
              We don't compete with other apps. We compete with everything that escapes you. With the mental load that never happens. With the mental load that exhausts you.
              We don't sell features: we sell clarity. And clarity is power.
            </p>
          </div>
          {/* Right Column (Pink) */}
          <div className="bg-pink-400 text-white rounded-2xl p-8 space-y-6">
            <h3 className="text-3xl font-bold">We are not an app. We are a change of logic.</h3>
            <p>
              We don't design for you to look at it. We design for you not to even notice it.
              Memorae doesn't seek attention, it acts just when you need it and disappears afterwards.
            </p>
            {/* Placeholder for character */}
            <div className="w-20 h-20 bg-white/30 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}