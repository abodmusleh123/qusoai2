import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>Produce High-Quality AI Influencer Videos in Minutes</h1>
            <p className='flex justify-center text-5xl'>Without Expensive Production Setups</p>
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>TMultiple AI Avatars for Every Audience</h1>
              <p className='mb-5'>Access 80+ life-like AI avatars representing diverse demographics <br />and backgrounds. Connect with your audience on a personal level by <br />tailoring your content to suit their preferences</p>
              <button className='p-2 px-3 border-1 rounded-xl '>Choose Your AI Avatar Now</button>
            </div>
        </div>
        <Content2/>
        <Content3/>
        </div>
    </section>
  )
}

export default ScaleContent