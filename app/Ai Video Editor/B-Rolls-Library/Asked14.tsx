'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: "Can I use the footage from quso.ai's B-Rolls library for commercial purposes?",
    answer: "Yes, you can use the footage from quso.ai's B-Rolls Library for commercial purposes. There are no usage restrictions because quso.ai's integration with Pexels API provides access to a vast library of copyright-free premium videos and images."
  },
  {
    question: "Are the clips available in different resolutions and formats?",
    answer: "Yes, quso.ai’s B-Rolls library footage is available in various resolutions and formats to accommodate different project needs and technical requirements."
  },
  {
    question: "Is there an option to search for specific keywords or themes within the library?",
    answer: "Yes, you can enter keywords or phrases related to the type of footage you are looking for, making it easier to find and access the desired clips."
  },
  {
    question: "Do I need to credit quso.ai when using the B-Rolls footage?",
    answer: "No, you do not need to credit quso.ai when using the B-Rolls footage."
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