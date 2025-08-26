import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'
import Content4 from './Content4'

function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>Create Professional Healthcare Content</h1>
            <h2 className='text-5xl flex justify-center md-5'>Without The Hassle</h2>

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Create Weeks Of Healthcare Content In Just 30 Minutes</h1>
                <p className='mb-5'>
                    Stay consistently active on social media without
                    <span>sacrificing patient time. Our AI content generator helps</span>
                    <span>you create professional health education posts, wellness</span>
                    <span>tips, and practice updates that resonate with your</span>
                    <span>audience.</span>
                    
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