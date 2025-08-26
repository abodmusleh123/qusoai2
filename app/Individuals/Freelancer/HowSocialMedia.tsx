import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'


function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>How Social Media AI Tool Helps</h1>
            <h2 className='text-5xl flex justify-center md-5'>BFreelancers Build Their Personal Brand
</h2>
            

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Deliver More Value To Clients Without Working Overtime</h1>
                <p className='mb-5'>
                    Our AI helps you generate engaging posts, videos, and
                    <span>visuals that look like they took days to create. Turn client</span>
                    <span>briefs into platform-perfect content, maintain consistent</span>
                    <span>brand voices, and deliver high quality content without</span>
                    <span>expensive design tools or video editors.</span>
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