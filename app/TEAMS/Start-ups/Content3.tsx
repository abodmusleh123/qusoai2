import React from 'react'
import Botton from '@/app/components/props/Button';
function Content3() {
  return (
    <section className='mt-40'>
         <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Run Your Entire Social Media Strategy On Autopilot</h1>
              <p className='mb-5'>
                      Schedule weeks of content in advance, automatically
                    <span>repurpose one piece of content into multiple formats,</span>
                    <span>and maintain an active presence across all channels</span>
                    <span>without daily management.</span>
                    
                </p>
              
            </div>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex justify-center my-5'>
            <Botton title="Start creating for free" />
            </div>
        </div>
    </section>
  )
}

export default Content3