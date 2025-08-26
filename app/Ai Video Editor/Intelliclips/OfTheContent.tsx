import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>30% of the Content, 100% of the Impact</h1>
            
            
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Optimize Engagement</h1>
              <p className='mb-5'>Intelliclips generate clips that capture 30% of your total video length,<br />ensuring that your content remains engaging and to the point. Keep<br /> your audience hooked with concise and impactful video highlights.</p>
              <button className='p-2 px-3 border-1 rounded-xl '>
                    Optimize with Intelliclips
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