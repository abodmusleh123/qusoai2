import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'


function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>From Script to Publish – Simplify Your Workflow</h1>
            
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>From Idea to Video, in Minutes</h1>
              <p className='mb-5'>Skip the tedious process of video creation. quso.ai automates<br />scripting, editing, and rendering, helping you generate professional- <br />quality videos in just a few clicks..</p>
              <button className='p-2 px-3 border-1 rounded-xl '>Start Creating Videos in Minutes</button>
            </div>
        </div>
        <Content2/>
        <Content3/>
        </div>
    </section>
  )
}

export default ScaleContent