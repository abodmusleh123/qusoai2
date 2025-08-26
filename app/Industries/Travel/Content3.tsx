import React from 'react'
import Botton from '@/app/components/props/Button';
function Content3() {
  return (
    <section className='mt-40'>
         <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Manage All Your Social Platforms From One Dashboard</h1>
              <p className='mb-5'>
                     Stop switching between apps and wasting precious
                    <span>business hours. See what's working across platforms,</span>
                    <span>understand your audience better, and make smart</span>
                    
                    <span>decisions about your social strategy without getting</span>
                    <span>overwhelmed by data or jumping between different tools.</span>
                    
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