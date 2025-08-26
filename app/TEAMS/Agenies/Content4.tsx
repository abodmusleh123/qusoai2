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
                <h1 className='text-3xl mb-5'>Automate Social Media Management</h1>
                <p className='mb-5'>
                        Automate like a pro. Bulk-schedule posts, enhance performance with
                    <span>AI insights, and focus on strategy while Quso.ai keeps your social</span>
                    <span>media consistent and impactful</span>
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