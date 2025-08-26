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
    title: "Framing Made Easy",
    description: `Save time and effort with CutMagic's automatic scene change detection, which intuitively marks scene transitions and allows you to easily adjust or remove them. This feature streamlines your video editing workflow, making it simpler to identify where scenes change and how they flow together. By automating the detection of these changes, CutMagic enables you to focus more on creative aspects like storytelling and less on manual editing tasks.`,
  },
  {
    id: 2,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M5 3h14v2H5V3zm0 14h14v2H5v-2zM5 10h14v2H5v-2z"/>
      </svg>
    ),
    title: "Automated Multicam Editing",
    description: `Seamlessly edit multicam videos with CutMagic's AI-driven scene detection. It automatically identifies different camera angles, making it a breeze to switch between perspectives. Whether you're editing interviews or live events, CutMagic's automatic detection ensures smooth transitions between camera angles, saving you time and effort..

‍`,
  },
  {
    id: 3,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 4h12v16H6V4zm2 4h8v2H8V8zm0 4h8v2H8v-2z"/>
      </svg>
    ),
    title: "Track and Customize Transitions",
    description: `Enhance your video's flow by tracking and customizing transitions effortlessly. CutMagic's intelligent detection enables you to modify cuts and transitions with precision, ensuring your video flows seamlessly from one scene to the next. This feature allows you to create polished videos that captivate your audience with smooth, professional transitions.`,
  },
];

export default function ToolEffortless() {
  return (
    <section className="bg-purple-100 py-12 px-6 text-center">
      <h2 className="text-5xl font-bold  max-w-3xl mx-auto">
       Identify different scenes and
      </h2>
        <p className='flex justify-center mb-12 text-5xl'>transitions with CutMagic</p>
        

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


