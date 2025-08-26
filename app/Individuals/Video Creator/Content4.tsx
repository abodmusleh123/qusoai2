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
                <h1 className='text-3xl mb-5'>Create Professional Content Without The Pro Tools</h1>
                <p className='mb-5'>
                        Add captions that grab attention, create custom thumbnails that drive
                    <span>Clicks, and enhance your videos with trending effects – all with just a</span>
                    <span>few clicks.</span>
                    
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