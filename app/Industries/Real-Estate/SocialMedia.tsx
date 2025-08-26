import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'
import Content4 from './Content4'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>quso.ai - Social Media</h1>
            <h2 className='text-5xl flex justify-center md-5'>co-pilot built for top realtors like you!</h2>
            <p className='flex justify-center'>Creating real estate videos and engaging in real estate video marketing can help you stand</p>
            <p className='flex justify-center mb-10'>out, make connections, and sell more</p>
            
            
            
            
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Boost your Social Media</h1>
                <p className='mb-5'>
                    With quso.ai, you don’t have to worry about your social
                    <span>media growth. Schedule posts across multiple social</span>
                    <span>platforms, build content calendar and get insights without</span>
                    <span>leaving the platform</span>
                    
                </p>
             
            </div>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
        </div>
        <Content2/>
        <Content3/>
        <Content4/>
        </div>
    </section>
  )
}

export default ScaleContent