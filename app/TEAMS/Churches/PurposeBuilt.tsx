import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'


function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>An AI Social Media Co-Pilot Built Just for</h1>
            <h2 className='text-5xl flex justify-center md-5'>You!</h2>
            <p className=' flex justify-center'>Creating church sermon videos and engaging in church video marketing can help you stand</p>
            <p className=' flex justify-center'>out, build community, and evangelize more.</p>

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Boost Your Social Media</h1>
                <p className='mb-5'>
                    With quso.ai, you don’t have to worry about your social
                    <span>media growth. Schedule post across multiple social</span>
                    <span>platforms, build content calendar and get insights without</span>
                    <span>leaving the platform</span>
                    
                    
                    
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