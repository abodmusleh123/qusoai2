import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>Stop Stressing Over Social Media—We Got You Covered</h1>
            
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-green-200 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Post Weeks of Content in Advance</h1>
              <p className='mb-5'>Save time and maintain consistency by planning and automating your<br />social media posts across multiple platforms. Set optimal posting <br />times and let the scheduler take care of the rest.</p>
              <button className='p-2 px-3 border-1 rounded-xl '>Schedule Your Social Media Posts Now</button>
            </div>
        </div>
        <Content2/>
        <Content3/>
        </div>
    </section>
  )
}

export default ScaleContent