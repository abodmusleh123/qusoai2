import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'


function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>quso.ai Is an AI Co-Pilot Built for Content</h1>
            <h2 className='text-5xl flex justify-center md-5'>Creators</h2>
            

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Create 30 Days Worth Of Content From A Single Video</h1>
                <p className='mb-5'>
                    quso.ai analyzes your videos and automatically
                    <span>generates short-form clips, carousels, blog posts, and</span>
                    <span>social captions. Extract the best moments, create viral-.</span>
                    <span>worthy hooks, and optimize every piece for different</span>
                    <span>platforms</span>
                    
                    
                    
                    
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