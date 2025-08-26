'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: "What is Intelliclips by quso.ai? ",
    answer: "Intelliclips is a cutting-edge AI tool developed by quso.ai that allows users to automatically extract and create engaging video clips from longer video content. These clips capture the essence of your video, making it easy to share impactful moments across various platforms."
  },
  {
    question: "How does Intelliclips work?",
    answer: "Intelliclips works by analyzing your video content using artificial intelligence to identify key moments. It automatically generates short, engaging clips that you can download or directly publish to platforms like TikTok, Facebook, Instagram, LinkedIn, Twitter, and YouTube Shorts."
  },
  {
    question: "What are the benefits of using Intelliclips?",
    answer: "Intelliclips offers several benefits: Saves time: Quickly create compelling video clips without extensive manual editing. Boosts engagement: Captivate your audience with concise, impactful highlights. Easy access: Tagging features make it simple for viewers to find and watch relevant parts of your video."
  },
  {
    question: "How many clips can I create from a single video?",
    answer: "You can create up to five intelligent clips from a single video using Intelliclips. Each clip is designed to be a concise, compelling highlight that enhances viewer engagement."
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