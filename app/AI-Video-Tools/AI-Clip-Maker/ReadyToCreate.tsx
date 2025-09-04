import React from 'react'
import Contentt2 from './Content2'
import Contentt3 from './Content3'
import Button from '../../components/props/Button'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
      
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>No Quality Loss</h1>
              <p className='mb-5'>
                        Ensure your videos retain their original quality when you add images
                    <span>with quso.ai. Our tool preserves the high-definition 1080p clarity and</span>
                    <span>detail of your content, ensuring your visuals always look sharp and</span>
                    <span>professional.</span>
                    <span>the rest. Ideal for repurposing webinars, podcasts, interviews, and</span>
                    <span>more.</span>
                    <Button title='Add Images to Video Instantly'/>
                </p>
            </div>
        </div>
        <Contentt2/>
        <Contentt3/>
        </div>
    </section>
  )
}

export default ScaleContent