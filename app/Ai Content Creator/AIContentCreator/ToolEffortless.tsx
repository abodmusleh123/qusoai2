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
    title: "AI-Powered Video Clips in Seconds",
    description: `Our AI clips generator identifies the most engaging moments from your videos, automatically trimming and editing them into shareable clips. Perfect for TikTok, Instagram, or any platform, this feature saves you hours of editing time.`,
  },
  {
    id: 2,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M5 3h14v2H5V3zm0 14h14v2H5v-2zM5 10h14v2H5v-2z"/>
      </svg>
    ),
    title: "Engaging Social Media Posts in Minutes",
    description: `quso.ai’s post generator crafts captions, hashtags, and post ideas tailored to your audience. Just input a topic, and let the AI handle the creativity to drive engagement effortlessly.`,
  },
  {
    id: 3,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 4h12v16H6V4zm2 4h8v2H8V8zm0 4h8v2H8v-2z"/>
      </svg>
    ),
    title: "Convert Text to Video in No Time",
    description: `Turn ideas into professional-quality videos in no time. Add voiceovers, subtitles, and animations with just a click, making your content stand out across platforms.`,
  },
];

export default function ToolEffortless() {
  return (
    <section className="bg-purple-100 py-12 px-6 text-center">
      <h2 className="text-5xl font-bold  max-w-3xl mx-auto">
        Your All-In-One AI Tool for Effortless 
      </h2>
        <p className='flex justify-center mb-12 text-5xl'>Content Creation</p>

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


