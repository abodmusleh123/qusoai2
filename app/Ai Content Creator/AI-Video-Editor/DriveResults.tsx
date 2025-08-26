import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>Drive Results for Your Social Campaigns With Our AI</h1>
            <h1 className='text-5xl flex justify-center'>Video Editor </h1>
            
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Automated Branding for Consistent Messaging</h1>
              <p className='mb-5'>Maintain a cohesive brand presence with quso.ai’s automated<br />branding tools. The AI applies your brand’s colors, logos, and fonts<br />consistently across all your videos, reinforcing brand identity and <br />making your content instantly recognizable.</p>
              <button className='p-2 px-3 border-1 rounded-xl '>
                    Edit Video for Social Media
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