'use client';
import React, { useState } from 'react'

const faqs = [
  {
    question: "How do I schedule social media posts for free?",
    answer: "quso.ai offers a robust, free tool for scheduling social media posts. By using our platform, you can effortlessly plan and schedule your content in advance. Simply upload your post, edit as needed, and set the dates and times for your posts to go live. This process ensures that your social media management is efficient and consistent without any cost."
  },
  {
    question: "Can I schedule posts for multiple social media platforms?",
    answer: "Yes, with quso.ai, you can schedule posts across multiple social media platforms. Our tool supports major networks including Instagram, TikTok, Facebook, LinkedIn, YouTube, and Twitter. This feature allows you to manage and streamline your social media strategy from a single, convenient platform."
  },
  {
    question: "How does quso.ai’s social media scheduler tool work?",
    answer: "Start by connecting your social media accounts to our platform. Then, upload and edit your video content using our tools. Once your content is ready, you can schedule your posts by selecting specific dates and times. Our visual content calendar helps you see all your scheduled posts at a glance, making it easy to adjust and optimize your posting schedule."
  },
  {
    question: "Is there a limit to the number of posts I can schedule?",
    answer: "quso.ai allows you to schedule a maximum of 300 posts on the Custom Growth plan, enabling you to maintain a consistent social media presence. You can bulk schedule posts and even automate repeat posts, ensuring that your content remains active and visible to your audience without restrictions."
  },
  {
    question: "How do I schedule social media posts?",
    answer: "To schedule social media posts using quso.ai, follow these simple steps: 1) Connect Your Social Media Accounts: Link your social media accounts to quso.ai. 2) Upload and Edit Your Video Content: Create and edit your videos using our platform. 3) Schedule Your Posts: Select the dates and times for your posts to go live using our visual content calendar. This process helps you manage your social media strategy efficiently, ensuring your posts reach the largest possible audience."
  },

];

function Asked2() {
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

export default Asked2