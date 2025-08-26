'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: "What is CutMagic?",
    answer: "CutMagic is an AI-powered tool by quso.ai that automates scene change detection in video editing. It helps identify and mark scene transitions automatically, making it easier to edit videos efficiently."
  },
  {
    question: "How does CutMagic work?",
    answer: "CutMagic uses advanced AI algorithms to analyze video footage and detect scene changes. It identifies different scenes and camera angles, allowing editors to adjust transitions more smoothly and save time."
  },
  {
    question: "What are the benefits of using CutMagic?",
    answer: "CutMagic offers several benefits: Automatic Scene Detection: Saves time by automatically marking scene changes. Efficient Editing: Streamlines video editing workflow, making it easier to adjust transitions. Professional Transitions: Enhances video flow with smooth and customized transitions."
  },
  {
    question: "How do I enable CutMagic in my quso.ai account?",
    answer: "To enable CutMagic: Log in to your quso.ai account. Navigate to All Projectsand select your video project. Check the box labeled 'Enable Cut Magic' to activate the scene change detection feature."
  },
  {
    question: "Can CutMagic handle multicam video editing?",
    answer: "Yes, CutMagic's AI-driven scene detection seamlessly edits multicam videos by automatically identifying different camera angles, making it easy to switch between perspectives during editing. This feature is particularly useful for editing interviews or live events, ensuring smooth transitions between camera angles."
  },
  
];

function Asked10() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className='w-full flex justify-center mt-6'>
      <div className='w-[60%]'>
        <h1 className='text-4xl font-bold flex justify-center'>Frequently Asked Questions</h1>
        
        <div className='mt-8'>
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b py-4">
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="font-semibold">{faq.question}</span>
                <span className="text-2xl select-none">
                  {openIdx === idx ? '✕' : '+'}
                </span>
              </div>
              <div
                className={`mt-3 text-gray-700 transition-all duration-300 ease-in-out overflow-hidden`}
                style={{
                  maxHeight: openIdx === idx ? '500px' : '0px',
                  opacity: openIdx === idx ? 1 : 0,
                }}
              >
                {openIdx === idx && faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Asked10