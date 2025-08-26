'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: "What platforms are supported for captioned video publishing?",
    answer: "Captioned videos can be directly published to Instagram, YouTube, TikTok, and more"
  },
  {
    question: "Can I customize the captions and hashtags?",
    answer: "Yes, you can fully edit the captions and hashtags to align with your brand tone and goals."
  },
  {
    question: "Can quso.ai generate captions for all languages?",
    answer: "The AI supports multiple languages, enabling you to create captions for global audiences."
  },
  {
    question: "How does the hashtag suggestion feature work?",
    answer: "The AI analyzes your video content and suggests hashtags that boost discoverability based on platform trends."
  },
  {
    question: "Will captions improve my video’s reach?",
    answer: "Yes, captions make your content accessible to more people and improve SEO, increasing the likelihood of discovery."
  },
  
];

function Asked7() {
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

export default Asked7