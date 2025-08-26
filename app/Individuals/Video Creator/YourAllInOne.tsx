import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'


function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>Your All-In-One Social Media Command</h1>
            <h2 className='text-5xl flex justify-center md-5'>Center</h2>
            

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Turn One Video Into A Month Of Social Content</h1>
                <p className='mb-5'>
                    quso.ai automatically identifies the best moments from
                    <span>your videos and turns them into shorts, reels, TikToks,</span>
                    <span>and more—all optimized for each platform's algorithm.</span>
                    <span>Perfect for video creators wanting to maximize the value</span>
                    <span>of every video they produce.</span>
                    
                    
                    
                </p>
             
            </div>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
        </div>
        <Content2/>
        <Content3/>
        
        </div>
    </section>
  )
}

export default TurnYour