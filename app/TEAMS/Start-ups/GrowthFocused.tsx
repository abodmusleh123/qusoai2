import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'


function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>Growth-Focused Social Tools Built For</h1>
            <h2 className='text-5xl flex justify-center md-5'>Resource-Conscious Startups</h2>

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Up Your Social Media Game</h1>
                <p className='mb-5'>
                    Our AI content generator helps you create professional-
                    <span>quality posts, videos, and graphics in minutes, not days.</span>
                    <span>Turn product updates, company milestones, and.</span>
                    <span>customer stories into engaging multi-channel content</span>
                    <span>without design skills or video expertise</span>
                    
                    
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