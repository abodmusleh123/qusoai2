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
                <h1 className='text-3xl mb-5'>Grow Your Podcast</h1>
                <p className='mb-5'>
                        quso.ai automatically identifies distinct chapters within your podcast
                    <span>episode and creates customizable clips complete with subtitles for</span>
                    <span>each segment. These clips are perfect for engaging your audience</span>
                    <span>and driving traffic to your full episodes. Viddy, our AI content</span>
                    <span>assistant, allows you to generate blog posts and ready-to-send</span>
                    <span>newsletters to keep your audience engaged and up to date.</span>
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