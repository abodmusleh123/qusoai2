import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>Automatically Generate Captions That Increase</h1>
            <h1 className='text-5xl flex justify-center'>Engagement and Social SEO </h1>
            
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-green-200 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Accurate Captions Without the Effort</h1>
              <p className='mb-5'>Save time by automating the captioning process. Let AI generate<br />professional captions for your videos, ensuring accessibility for all<br />audiences, including those with hearing impairments.</p>
              <button className='p-2 px-3 border-1 rounded-xl '>
                    Generate Captions Automatically Now
                    </button>
            </div>
        </div>
        <Content2/>
        <Content3/>
        </div>
    </section>
  )
}

export default ScaleContent