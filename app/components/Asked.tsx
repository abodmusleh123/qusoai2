'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: "Is vidyo.ai now quso.ai?",
    answer: "Yes, vidyo.ai is now a part of quso.ai. While vidyo.ai focused primarily on ai video editing and ai clipping along with social media management, quso.ai has expanded into a complete Social Media AI suite. We now offer suite of tools for content creation, scheduling, analytics, and video editing, making it an all-in-one solution for managing your social media presence."
  },
  {
    question: "Can I use quso.ai for free?",
    answer: "You can create professional looking videos without a subscription at zero cost using quso.ai. "
  },
  {
    question: "How does quso.ai work?",
    answer: "quso.ai is an all-in-one AI marketing platform that simplifies social media management. It helps you create content, manage multiple platforms, and edit videos effortlessly with AI tools. From generating posts and scheduling them at optimal times to creating professional-quality videos, quso.ai automates your workflow to save time and boost engagement."
  },
  {
    question: "Why should I choose quso.ai?",
    answer: "quso.ai is an AI Marketing company that helps you grow online. As your complete AI marketing team, we understand and deliver everything you need for social media success. Our AI Content Creator and AI Social Media Manager work together to drive your growth through engaging content creation, strategic scheduling, and comprehensive social media management."
  },
  {
    question: "I am a beginner, can I use quso.ai?",
    answer: "quso.ai is known for its user-friendly interface, especially for newcomers to AI technology. The software has an intuitive workflow, making it easy for beginners to navigate."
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

function Asked() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className='w-full flex justify-center mt-6'>
      <div className='w-[70%]'>
        <h1 className='text-4xl font-bold flex justify-center'>Frequently Asked Questions</h1>
        <p className='mt-3 flex justify-center'>Build an engaging social presence with our AI marketing team. From content ideation to execution, we help you grow authentically</p>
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

export default Asked