import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'
import Content4 from './Content4'

function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>Create Viral-Worthy Entertainment</h1>
            <h2 className='text-5xl flex justify-center md-5'>Content In Minutes</h2>

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Create Weeks of Product Content In Just One Hour</h1>
                <p className='mb-5'>
                    Our AI analyzes viral content patterns and helps you
                    <span>create scroll-stopping videos, engaging stories, and</span>
                    <span>shareable posts that resonate with your audience.</span>
                    <span>Keep your social media feeds fresh with content that</span>
                    <span>matches the quality of major entertainment brands, all</span>
                    <span>without the massive production costs.</span>
                    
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

export default TurnYour