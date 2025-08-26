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
                <h1 className='text-3xl mb-5'>Scale Your Business Without Scaling Your Hours</h1>
                <p className='mb-5'>
                        quso.ai helps you automate repetitive tasks, repurpose content
                    <span>across platforms, and maintain an active presence for all clients –</span>
                    <span>even when you're offline. Create content in bulk, schedule months in</span>
                    <span>advance, and let our smart tools handle the daily management while</span>
                    <span>you focus on strategy and growing your business.</span>
                </p>
                
            </div>
            </div>
             <div className='flex justify-center my-5'>
            <Botton title="Start Creating for free" />
            </div>
        </div>
        
    </section>
  )
}

export default Content2