import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'
import Content4 from './Content4'

function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>Power Up Your Tech Brand With AI-</h1>
            <h2 className='text-5xl flex justify-center md-5'>Driven Social Media Suite</h2>

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Cut Product Demo Creation Time With AI Video Generator</h1>
                <p className='mb-5'>
                    Whether it's product walkthroughs, feature updates, or
                    <span>technical tutorials, our AI video generator helps you</span>
                    <span>create professional demos without the production hassle</span>
                    
                    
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