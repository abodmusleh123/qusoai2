import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'
import Content4 from './Content4'

function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>Work Smarter, Not Longer On Social</h1>
            <h2 className='text-5xl flex justify-center md-5'>Media</h2>

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Create A Month's Worth Of Content In Just One Sitting</h1>
                <p className='mb-5'>
                    Say goodbye to daily social media stress. Our AI content
                    <span>generator helps you create professional-looking posts</span>
                    <span>videos, and graphics for every platform in minutes.</span>
                    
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