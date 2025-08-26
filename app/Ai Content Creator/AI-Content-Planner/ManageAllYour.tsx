import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>Manage All Your Platforms From One Dashboard</h1>
            
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-green-200 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Manage All Your Platforms From One Dashboard</h1>
              <p className='mb-5'>Eliminate the hassle of managing each social media platform<br />individually. Plan, schedule, and automate posts across Facebook, <br />Instagram, TikTok, Pinterest, and more—all from one intuitive</p>
              <button className='p-2 px-3 border-1 rounded-xl '>
Start Scheduling Your Posts Now</button>
            </div>
        </div>
        <Content2/>
        <Content3/>
        </div>
    </section>
  )
}

export default ScaleContent