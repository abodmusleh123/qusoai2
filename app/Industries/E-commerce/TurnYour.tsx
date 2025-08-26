import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'
import Content4 from './Content4'

function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>Turn Your Product Content Into Social</h1>
            <h2 className='text-5xl flex justify-center md-5'>Media Posts That Actually Drive Sales</h2>

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Create Weeks of Product Content In Just One Hour</h1>
                <p className='mb-5'>
                    Stop spending hours creating content for each product.
                    <span>Our AI-powered video generator transforms your product</span>
                    <span>photos and videos into professional, ready-to-post</span>
                    <span>content for every platform. Plus, automatically optimize</span>
                    <span>each content piece for multiple platforms.</span>
                    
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