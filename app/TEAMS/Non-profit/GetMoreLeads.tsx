import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'


function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>Purpose-Built Social Tools That</h1>
            <h2 className='text-5xl flex justify-center md-5'>Maximize Your Nonprofit's Impact</h2>
            

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Turn Every Impact Story Into Engaging Multi-Channel Content</h1>
                <p className='mb-5'>
                    Share your mission's impact without spending hours on
                    <span>content creation. Create professional-quality videos,</span>
                    <span>images, and posts that capture hearts and inspire action</span>
                    <span>– no design skills or video expertise needed</span>
                    
                    
                    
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