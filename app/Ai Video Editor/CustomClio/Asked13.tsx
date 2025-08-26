'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: "How do I get a clip from a video?",
    answer: "To get a clip from a video, you can use a video editing tool or service like quso.ai. With quso.ai, you can get social-ready clips using AI or create custom clips by selecting a timestamp or segment from the video's transcript."
  },
  {
    question: "What is clipping a video?",
    answer: "Clipping a video refers to selecting a specific portion or segment of the video that you want to extract or highlight. This can be done to create shorter, customized clips that focus on key moments or topics within the video."
  },
  {
    question: "How to get short custom video clips?",
    answer: "You can get short custom video clips using quso.ai: Sign in to your quso.ai account and go to All Projects. Select the video project where you want to create a custom clip. Choose your clip creation method: create from timestamp or create from transcript. Generate the clip, preview it, name it, and finalize it by adding personal touches like overlays, music, or captions."
  },
  {
    question: "Can I preview my custom clips before finalizing them?",
    answer: "Yes, after setting your desired start and end times, you can preview the clip to ensure it meets your expectations before creating the final version."
  },
  
  {
    question: "Is it possible to edit the start and end times of a clip after it's created?",
    answer: "Yes, you can adjust the start and end timestamps of your clips using intuitive grab bars on the timeline, allowing for precise editing even after the initial creation."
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