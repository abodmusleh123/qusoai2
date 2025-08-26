import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'


function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>What Makes quso.ai The Best Social</h1>
            <h2 className='text-5xl flex justify-center md-5'>Media Manager Tool</h2>
            

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Create A Week's Worth Of Content In Just One Hour</h1>
                <p className='mb-5'>
                    quso.ai helps you generate engaging posts, videos, and
                    <span>visuals in minutes, not hours. With built-in design tools</span>
                    <span>and video editing capabilities, create scroll-stopping.</span>
                    <span>content without jumping between multiple apps.</span>
                    
                    
                    
                    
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