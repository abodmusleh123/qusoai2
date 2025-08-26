import React from 'react'
import Botton from '@/app/components/props/Button';
function Content3() {
  return (
    <section className='mt-40'>
         <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Multiply Your Tech Content's Reach Without Extra Work</h1>
              <p className='mb-5'>
                     Get more value from every piece of content you create.
                    <span>quso.ai transforms your webinars, technical blogs, and</span>
                    <span>product updates into dozens of platform-specific posts</span>
                    <span>automatically.</span>
                    
                </p>
              
            </div>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex justify-center my-5'>
            <Botton title="Start creating now" />
            </div>
        </div>
    </section>
  )
}

export default Content3