import React from 'react';

export default function DecompressSection() {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-4xl font-extrabold text-gray-900 mb-12">
          Forgetfulness won't win twice.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left Column */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900">We didn't come to create another app.</h3>
            <p className="text-gray-800">
              The world doesn't need more productivity tools. It needs fewer things in the head.
              Memorae doesn't download: it integrates. It doesn't demand effort: it eliminates it.
            </p>
            
            {/* Image container with sky blue background */}
            <div className="h-40 rounded-xl overflow-hidden relative shadow-lg bg-sky-200"> {/* Added bg-sky-200 */}
              <img
                src="/app-icons.avif"
                alt="App icons"
                // These classes replicate layout="fill" and objectFit="cover"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* Right Column (Blue) */}
          <div className="bg-blue-600 text-white rounded-2xl p-8 space-y-6">
            {/* Card placeholders */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white/30 p-3 rounded-lg text-xs">MEETING...</div>
              <div className="bg-white/30 p-3 rounded-lg text-xs">LISTS...</div>
              <div className="bg-white/30 p-3 rounded-lg text-xs">REMINDER...</div>
            </div>
            <h3 className="text-3xl font-bold">We don't organize lives: we decompress them</h3>
            <p>
              Chaos isn't solved with more systems, but by removing friction. 
              Memorae converts messages into tasks, audios into text, ideas into action... Without you having to think.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}