import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'


function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>quso.ai Is the #1 Social Media Co-Pilot</h1>
            <h2 className='text-5xl flex justify-center md-5'>Built for Online Coaches
              <p className='flex justify-center'>Creating online coaching videos and engaging in video marketing can help you stand out,</p>
              <p className='flex justify-center'>make connections, and get leads.</p>
</h2>
            

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Create Professional Looking Videos</h1>
                <p className='mb-5'>
                    Make your coaching videos tell an engaging brand story.
                    <span>Add relevant stock media from quso.ai's built-in library of</span>
                    <span>stock images and footage. Or just add your own photos,</span>
                    <span>videos, and audio files to our editor.</span>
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