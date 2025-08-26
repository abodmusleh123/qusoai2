'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: "Can I generate videos from text?",
    answer: "Yes, you can generate trendy faceless videos with quso.ai."
  },
  {
    question: "Does the AI support multiple languages?",
    answer: "Yes, quso.ai supports multiple languages including Spanish, French, German."
  },
  {
    question: "How customizable are the AI outputs?",
    answer: "You can customize every element of the generated output starting from captions, script to the effects of the video."
  },
  {
    question: "Can I edit the AI-generated content after creation?",
    answer: "Yes, all AI-generated content can be customized using our intuitive editor. Adjust text, visuals, or layouts to perfectly match your brand's tone and style."
  },
  {
    question: "Is the AI suitable for all industries and niches?",
    answer: "Absolutely! Our AI Content Creator is versatile and works for any industry, from e-commerce and education to entertainment and tech. The content can be tailored to suit your specific audience and goals."
  },
  {
    question: "What types of videos can I upload on the quso.ai app?",
    answer: "quso.ai lets you import a video from YouTube or upload a full video in mp4, m4v, mov & webm format. Free users can upload 5GB and Pro users can upload 15GB files. "
  },
  {
    question: "What languages are supported by quso.ai?",
    answer: "quso.ai currently supports English, Spanish, German, and French and will soon be adding more languages to cater to a wider audience."
  },
  {
    question: "Do you have stock video and audio?",
    answer: "Yes, quso.ai has an integrated B rolls library using which you can enhance your storytelling with our royalty-free stock images, videos and audios."
  },
];

function Asked3() {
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

export default Asked3