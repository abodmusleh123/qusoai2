'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: "Can AI content repurposing improve my social media engagement?",
    answer: "Yes, AI content repurposing can significantly boost your social media engagement. quso.ai helps by clipping your videos into attention-grabbing snippets, adding customized subtitles, and using viral social media templates to make your content more shareable. The AI also allows you to schedule posts across multiple platforms, ensuring that your content goes live at optimal times for maximum reach and engagement."
  },
  {
    question: "How does quso.ai save time in repurposing content?",
    answer: "quso.ai’s AI handles many time-consuming tasks like video clipping, adding subtitles, resizing for platform-specific formats, and even generating social media posts. Instead of manually going through long videos to find the best parts, quso.ai (formerly vidyo.ai) does the heavy lifting by identifying high-engagement segments and offering an editor to quickly finalize the content. This allows creators to repurpose their videos faster, leaving more time for creativity and strategy."
  },
  {
    question: "Can I maintain brand consistency using quso.ai’s content repurposing software?",
    answer: "Yes, quso.ai makes it easy to maintain brand consistency across all your repurposed content. It allows for automatic application of brand elements like logos, color schemes, and fonts. Whether you're creating short-form content for TikTok or repurposing videos for Instagram, your brand identity remains intact, ensuring a unified look and feel across platforms."
  },
  {
    question: "Can quso.ai help with optimizing content for different social media platforms?",
    answer: "Yes, quso.ai is designed to optimize your content for various social media platforms. It offers platform-specific resizing for TikTok, Instagram, YouTube Shorts, and more, ensuring your videos fit each platform’s requirements. Additionally, quso.ai (formerly vidyo.ai) suggests the best-performing clips and includes built-in social media templates to maximize your content’s reach and impact across different channels."
  },
  {
    question: "Is it difficult to use quso.ai’s content repurposing tools if I have no video editing experience?",
    answer: "Not at all! quso.ai is built with ease of use in mind, even for creators with no prior video editing experience. Its clean and intuitive interface allows you to upload videos, auto-generate clips, and customize them with a few clicks. The AI does most of the work, offering editing tools that are simple yet powerful, so you can create professional-quality content without needing advanced skills."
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