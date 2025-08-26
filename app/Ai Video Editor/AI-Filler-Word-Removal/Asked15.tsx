'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: "How do you remove filler words (ah, uh, uhm, etc.)?",
    answer: "Removing filler words such as ah, uh, and uhm can be easily accomplished using quso.ai. With its one-click silence and filler-word removal feature, you can instantly eliminate verbal clutter from your audio and video recordings. This streamlined editing process saves you significant time, allowing you to focus on creating engaging content."
  },
  {
    question: "How to remove filler words from videos?",
    answer: "To remove filler words from videos, simply upload your footage to quso.ai and enable the 'Remove silences and filler words' option under the ‘Magic tools’ section. The tool will automatically detect and eliminate all unwanted filler words and silences, making your editing process efficient and hassle-free. This feature not only enhances the overall quality of your videos but also ensures that your message is communicated clearly and effectively, leading to better viewer retention."
  },
  {
    question: "What app removes filler words?",
    answer: "For those looking for apps that specialize in removing filler words, options like quso.ai are excellent choices. With over 2 million businesses already benefiting from this tool, you can join the ranks of professionals projecting confidence and clarity in their communications by eliminating filler words from your video content."
  },
  {
    question: "Is the filler word removal feature available for all video formats?",
    answer: "quso.ai supports a wide range of video formats. However, it's recommended to check the platform's specifications to ensure compatibility with your specific file type.."
  },
  {
    question: "Can I review the edits before finalizing the video?",
    answer: "Yes, after the AI processes your video, you can review the changes and make any additional edits before exporting the final version, ensuring it meets your expectations."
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