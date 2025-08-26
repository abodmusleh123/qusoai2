import React from 'react'
import Botton from '@/app/components/props/Button';
function Content2() {
  return (
    <section className='mt-40'>
        
             <div >
                <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
                <h1 className='text-3xl mb-5'>Exclusive Coaching Templates</h1>
                <p className='mb-5'>
                        Streamline your video creation process with quso.ai's exclusive
                    <span>coaching templates. Our selection of ready-made templates is</span>
                    <span>designed specifically for coaches, making it easy to create</span>
                    <span>professional videos in minutes. Customize templates with your</span>
                    <span>agency’s logo and message, and share directly to your social media</span>
                    <span>channels or download.</span>
                </p>
                
            </div>
            </div>
             <div className='flex justify-center my-5'>
            <Botton title="Start editing now" />
            </div>
        </div>
        
    </section>
  )
}

export default Content2