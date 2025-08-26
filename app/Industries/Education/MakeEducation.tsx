import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'
import Content4 from './Content4'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>Make Education Content Creation</h1>
            <h2 className='text-5xl flex justify-center md-5'>Effortless</h2>

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Turn Lectures Into Engaging Social Media Video Clips</h1>
                <p className='mb-5'>
                    Create quick lecture recaps, student testimonials, or
                    <span>campus event highlights without any video editing</span>
                    <span>experience. Perfect for keeping your social media</span>
                    <span>channels active with valuable content that resonates with</span>
                    <span>students and parents.</span>
                    
                </p>
             
            </div>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
        </div>
        <Content2/>
        <Content3/>
        <Content4/>
        </div>
    </section>
  )
}

export default ScaleContent