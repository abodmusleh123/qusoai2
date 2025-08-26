'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: " What languages can I use with quso.ai’s AI video caption generator?",
    answer: "quso.ai’s AI video caption generator is versatile, supporting multiple languages including English, Spanish, French, and German. It’s perfectly suited for creating accurate captions and subtitles, enhancing accessibility for audiences worldwide."
  },
  {
    question: "How can I tailor captions to fit my brand with quso.ai?",
    answer: "With quso.ai, customizing your video captions is straightforward. Adjust fonts, colors, sizes, and animations directly in our tool to ensure your captions match your brand’s identity. You can even upload your own fonts for a unique look."
  },
  {
    question: "Can I download captions in SRT format from quso.ai?",
    answer: "Yes, quso.ai allows you to easily download your AI-generated captions in SRT format or export videos with embedded subtitles, streamlining the process for creators and professionals alike."
  },
  {
    question: "Is it possible to share captioned videos across social platforms using quso.ai?",
    answer: "Definitely. quso.ai’s caption generator enables you to share your captioned videos seamlessly on major social platforms like Pinterest, TikTok, Facebook, Instagram, LinkedIn, Twitter, and YouTube Shorts, broadening your reach and impact."
  },
  {
    question: "How does quso.ai enhance the global reach of my videos?",
    answer: "quso.ai's AI caption generator allows you to create subtitles in multiple languages, enabling you to reach a broader audience. By adding subtitles, you improve accessibility, attract international viewers, and enhance engagement, thereby extending your video's global reach."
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