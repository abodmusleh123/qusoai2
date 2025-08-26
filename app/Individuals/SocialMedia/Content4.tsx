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
                <h1 className='text-3xl mb-5'>Scale Your Content Production Without Scaling Your Hours</h1>
                <p className='mb-5'>
                        quso.ai repurposes your content into multiple formats, saving you
                    <span>hours of manual work. Create videos from reddit posts, and split long</span>
                    <span>fvideos into platform-optimized clips—all automatically adjusted for</span>
                    <span>each platform's specifications and best practices</span>
                   
                    
                </p>
                
            </div>
            </div>
             <div className='flex justify-center my-5'>
            <Botton title="Start creating for free" />
            </div>
        </div>
        
    </section>
  )
}

export default Content2