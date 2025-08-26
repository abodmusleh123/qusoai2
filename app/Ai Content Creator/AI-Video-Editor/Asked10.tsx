'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: " iam a beginner, can I use quso.ai?",
    answer: "Using an AI video editor is simple:Upload your video or start from a template. Use AI tools like auto-captioning, scene detection, or smart trimming. Customize with text, effects, or brand colors.Export in HD with no watermark (paid plans). No technical skills needed—the AI handles complex edits in minutes."
  },
  {
    question: "Is there an AI video editor?",
    answer: "Yes! quso.ai is a powerful AI video editor that automates tasks like:Auto-subtitles (85% accuracy, 20+ languages). Voiceovers (AI-generated or cloned voices). Background removal (green-screen effect without a studio). Try it free—no watermark on exports for paid users.."
  },
  {
    question: "Is this online video editor really free with no watermark?",
    answer: "Yes! Unlike many free editors that add watermarks, our tool offers 100% watermark-free exports even in the free plan. (Note: Some features may require a paid upgrade.)"
  },
  {
    question: "Do I need to download software to remove watermarks?",
    answer: "Nope! Our editor works entirely online—just upload, edit, and export. No downloads or installations."
  },
  {
    question: "In what resolution will the download files be in?",
    answer: "Free users can download files in 720p resolution, while paid users have access to high-definition 1080p resolution downloads."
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