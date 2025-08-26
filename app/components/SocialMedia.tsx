import React from 'react'
import Button from './props/Button'
import CartSocialmedia from './props/CartSocialmedia'

function SocialMedia() {
  const cards = [
  { title: "Social Media Scheduler", desc: "Schedule your social media posts in advance." },
  { title: "AI Content Planner", desc: "Stop planning content in spreadsheets." },
  { title: "Social Media Analytics", desc: "Track your social media growth with integrated social media analytics." },
  { title: "AI Social Captions", desc: "Press one button for endless captions, trending hashtags, and descriptions in your brand voice." },
  { title: "AI Social Captions", desc: "Press one button for endless captions, trending hashtags, and descriptions in your brand voice." },
  { title: "AI Social Captions", desc: "Press one button for endless captions, trending hashtags, and descriptions in your brand voice." },
  { title: "AI Social Captions", desc: "Press one button for endless captions, trending hashtags, and descriptions in your brand voice." },
];
  return (
    <section className='w-full flex justify-center mt-10'>
        <div className='w-[70%] '>
            <div>
                <h2 className='text-2xl font-bold mb-4'>Social Media <br />Just Became Effortless</h2>
                
                <div className='flex items-center justify-between mt-7'>
                    <p>Save hours creating, scheduling, and managing content across all platforms with quso.ai <br /> that learns your brand voice and automates your social strategy.</p>
                    <Button title="Manage Socials Now"/>
                </div>

                <div>
                  <CartSocialmedia cards={cards} />
                </div>
            </div>
        </div>
    </section>
  )
}

export default SocialMedia