// components/FeatureCards.js
import React from 'react';

const features = [
  {
    id: 1,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M10 16.5l6-4.5-6-4.5v9zM21 7v10c0 1.103-.897 2-2 2H5c-1.103 0-2-.897-2-2V7c0-1.103.897-2 2-2h14c1.103 0 2 .897 2 2z"/>
      </svg>
    ),
    title: "Streamlined editing process",
    description: `Video filler word removal tools automate the tedious task of manually cutting out unwanted filler words. By using this feature by quso.ai, you can instantly eliminate pauses and verbal clutter with just one click. This allows you to complete your edits in a fraction of the time, enabling you to publish content faster and keep your audience engaged.`,
  },
  {
    id: 2,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M5 3h14v2H5V3zm0 14h14v2H5v-2zM5 10h14v2H5v-2z"/>
      </svg>
    ),
    title: "Enhanced message clarity",
    description: `  quso.ai helps clarify your message by removing distracting filler words like “you know, uh, er, uhm” that can confuse viewers. By focusing on the core content and eliminating unnecessary verbal pauses, your message becomes more straightforward and impactful. This clarity can lead to better audience understanding and retention of key points.

‍`,
  },
  {
    id: 3,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 4h12v16H6V4zm2 4h8v2H8V8zm0 4h8v2H8v-2z"/>
      </svg>
    ),
    title: "Professional presentation",
    description: `Removing filler words from audio elevates the professionalism of your videos. A polished final product without verbal clutter reflects positively on your brand or personal image. This is especially important for webinars and marketing videos, where first impressions matter significantly.`,
  },
];

export default function Delivers100() {
  return (
    <section className="bg-purple-100 py-12 px-6 text-center">
      <h2 className="text-5xl font-bold  max-w-3xl mx-auto">
       quso.ai delivers 100% polished, filler-
      </h2>
        <p className='flex justify-center mb-12 text-5xl'>free speech</p>
        

      <div className="max-w-6xl mx-auto grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {features.map(({ id, icon, title, description }) => (
            <div key={id} className="bg-white rounded-md p-6 text-left shadow-sm">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center mb-4 text-white">
              {icon}
            </div>
            <h3 className="font-semibold text-lg mb-2">{title}</h3>
            <p className="text-sm text-gray-700">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


