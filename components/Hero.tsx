
import React from 'react'
import Button from './props/Buttton';
export default function Hero() {
  return (
    <section className='flex w-full justify-center'>
        <div className='w-[70%]    '>
            
            <div className='text-black font-bold'>
                <h1 className='text-7xl  '>
                    <span className='flex justify-center'>Turn YouTube, Reddit, and AI</span>  
                    <span className='flex justify-center'>Stories into Viral TikToks,</span> 
                    <span className='flex justify-center'>Reels, and Shorts</span> </h1>
            </div>

            <p className='flex justify-center py-3'>Edit videos with the power of AI automation, captions, and dynamic templates.</p>
            
            <div className='flex justify-center py-2'>
                <Button title="Try ClipGOAT for Free" href="/Home" />
            </div>
        </div>  
    </section>
  )
}