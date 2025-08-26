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
                <h1 className='text-3xl mb-5'>Create Professional Looking Videos</h1>
                <p className='mb-5'>
                        Make your church videos tell an engaging story. Add relevant stock
                    <span>media from quso.ai's built-in library of stock images and footages. Or</span>
                    <span>just add your own photos, videos and audio files to the AI video</span>
                    <span>editor.</span>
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