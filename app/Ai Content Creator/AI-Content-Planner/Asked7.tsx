'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: "What platforms does the AI Content Planner support?",
    answer: "The tool supports Facebook, Instagram, YouTube, TikTok, Pinterest, Twitter, and more."
  },
  {
    question: "Can I upload new content directly into the planner?",
    answer: "Yes, you can easily upload videos, images, and other media directly from your device to create new posts."
  },
  {
    question: "How does the visual calendar help with organization?",
    answer: "The calendar provides a clear overview of your posting schedule, helping you stay consistent and organized."
  },
  {
    question: "Can I integrate ongoing projects into my schedule?",
    answer: "Absolutely! You can repurpose and schedule content from your existing projects to maximize their value."
  },
  {
    question: "Does the planner recommend posting times?",
    answer: "Yes, the AI Content Planner suggests optimal posting times for each platform to maximize engagement."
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