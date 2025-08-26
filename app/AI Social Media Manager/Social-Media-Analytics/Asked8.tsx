'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: "What platforms are supported by Social Media Analytics?",
    answer: "Our tool supports Facebook, Instagram, TikTok, Pinterest, LinkedIn, Twitter/X, and more."
  },
  {
    question: "Can I compare my performance against competitors?",
    answer: "Yes, the benchmarking feature allows you to compare your performance to competitors or industry standards."
  },
  {
    question: "Are the social media reports customizable?",
    answer: "Absolutely! You can tailor reports to focus on the metrics that matter most to your goals."
  },
  {
    question: "How often is the data updated?",
    answer: "The data is updated in real-time to ensure you have the most accurate insights available."
  },
  {
    question: "Does this feature provide audience demographics?",
    answer: "Yes, you can view detailed demographic and behavioral insights about your audience."
  },
  
];

function Asked8() {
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

export default Asked8