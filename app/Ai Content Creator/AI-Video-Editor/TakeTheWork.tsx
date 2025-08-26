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
    title: "Smart Scene Detection",
    description: `Maximize viewer retention with quso.ai’s smart scene detection. The AI identifies and trims unnecessary footage, making your videos more dynamic and engaging. This means more captivating content for your audience and higher interaction rates on your social media posts.`,
  },
  {
    id: 2,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M5 3h14v2H5V3zm0 14h14v2H5v-2zM5 10h14v2H5v-2z"/>
      </svg>
    ),
    title: "Auto Tailor Content for Each Platform",
    description: `quso.ai’s AI video editor customizes your content for various social media platforms. Whether it’s a short TikTok clip or a detailed Instagram story, the AI adjusts the format and length to suit each platform's requirements, ensuring optimal performance and reach. Choose from a variety of templates tailored for different social media formats, and adapt them effortlessly.

‍`,
  },
  {
    id: 3,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 4h12v16H6V4zm2 4h8v2H8V8zm0 4h8v2H8v-2z"/>
      </svg>
    ),
    title: "AI-Generated Subtitles & Captions",
    description: `Save time and enhance accessibility with quso.ai’s AI-generated subtitles and descriptions for social media posts, automatically generated and perfectly synchronized with your video. These features make your content more inclusive and engaging for a broader audience, without manual effort.`,
  },
];

export default function ToolEffortless() {
  return (
    <section className="bg-purple-100 py-12 px-6 text-center">
      <h2 className="text-5xl font-bold  max-w-3xl mx-auto">
       Take the Work Out of Social
      </h2>
        <p className='flex justify-center mb-12 text-5xl'>Management With Our AI Video Editor</p>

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


