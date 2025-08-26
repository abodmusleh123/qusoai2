import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>Scale Your Content Creation Without Drowning in</h1>
            <p className='flex justify-center text-5xl'>Production Work</p>
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Turn Moments Into Viral Clips</h1>
              <p className='mb-5'>quso.ai automatically identifies the best moments from your videos <br />and convert them into shareable, short-form clips optimized for <br />TikTok, Instagram, and more.</p>
              <button className='p-2 px-3 border-1 rounded-xl '>Try AI Video Clipping</button>
            </div>
        </div>
        <Content2/>
        <Content3/>
        </div>
    </section>
  )
}

export default ScaleContent