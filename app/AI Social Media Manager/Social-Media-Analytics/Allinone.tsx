import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>All-In-One Analytics To Maximize Your Social Media</h1>
            <h1 className='text-5xl flex justify-center'>Impact</h1>
            
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-green-200 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Understand How Your Content Performs</h1>
              <p className='mb-5'>Track essential metrics such as engagement rates, impressions, and<br />follower growth across multiple platforms. Identify which posts<br />resonate most and refine your strategy for success.</p>
              <button className='p-2 px-3 border-1 rounded-xl '>
                Start Measuring Your Performance Today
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