'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: "How many AI avatars are available",
    answer: "Choose from over 80 diverse, life-like AI avatars."
  },
  {
    question: "Can I customize the scripts and visuals?",
    answer: "Yes, you can fully edit scripts, subtitles, and visual elements to fit your brand."
  },
  {
    question: "What platforms are supported for video publishing?",
    answer: "Export videos optimized for Instagram, TikTok, YouTube, and other major platforms."
  },
  {
    question: "How long does it take to create a video?",
    answer: "Generate professional videos in just a few minutes with quso.ai (formerly vidyo.ai)"
  },
  {
    question: "Does this feature support multilingual scripts?",
    answer: "Currently supports English, with additional languages in development."
  },
  
];

function Asked4() {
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

export default Asked4