'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: "How do you overlay a picture on a video for free?",
    answer: " To overlay a picture on a video for free, upload your video to quso.ai's online editor. Use the overlay tool to add your image, customize its appearance, and download the final video without any cost."
  },
  {
    question: "Can I add a logo to my video with quso.ai?",
    answer: "Yes, you can easily add a logo to your video using quso.ai. Simply upload your logo image and use the editor to position and size it appropriately on your video."
  },
  {
    question: "Is it possible to add images to MP4 videos?",
    answer: "Absolutely! quso.ai supports adding images to MP4 videos. Upload your MP4 file and the image you want to overlay, then use our tool to customize and enhance your video."
  },
  {
    question: "How do I add an image to a video without a watermark?",
    answer: "With quso.ai premium plans, you can add images to your videos without any watermarks. Our online editor ensures your videos remain professional and watermark-free."
  },
  {
    question: "Can I edit and overlay images on videos online?",
    answer: "Yes, quso.ai provides an online video overlay tool that allows you to add, edit, and customize images directly in your browser. No downloads or installations are needed, making it convenient and easy to use."
  },
  
];

function Asked4() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className='w-full flex justify-center mt-12'>
      <div className='w-[80%]'>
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

export default Asked4