import { Bot } from 'lucide-react'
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
                <h1 className='text-3xl mb-5'>Create professional looking videos</h1>
                <p className='mb-5'>
                        Make your real estate marketing videos tell an engaging brand story.
                    <span>Add relevant stock media from quso.ai's built-in library of stock</span>
                    <span>images and footages. Or just add your own photos, videos and audio</span>
                    <span>files to our editor.</span>
                    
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