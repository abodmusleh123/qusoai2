import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>Create custom clips that resonates with your audience</h1>
            <h2 className='text-5xl flex justify-center'>using quso.ai</h2>
            
            
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Optimize Engagement</h1>
              <p className='mb-5'>To cut based on start and end time from the source video and avoid<br />having to do the math, specify the start and end time as the input<br /> option. Preview the clip to ensure it has been cut to the desired <br />length. This approach simplifies the process of creating precise video</p>
              <button className='p-2 px-3 border-1 rounded-xl '>
                    Make custom clip using timestamp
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