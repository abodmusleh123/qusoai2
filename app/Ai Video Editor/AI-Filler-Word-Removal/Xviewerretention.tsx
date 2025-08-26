import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>2x viewer retention with quso.ai’s filler word remover</h1>
            
            
            
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Studio-grade audio quality</h1>
                <p className='mb-5'>
                    The combination of quso.ai’s intuitive interface and audio
                    <span>enhancement algorithms makes cleaning up video audio easier than</span>
                    <span>ever before. With this powerful tool, you can ensure your videos have</span>
                    <span>studio-grade audio quality that engages viewers and delivers your</span>
                    <span>message clearly.</span>
                </p>
              <button className='p-2 px-3 border-1 rounded-xl '>
                    Eliminate filler words from audio
                    </button>
            </div>
        </div>
        <Content2/>
        <Content3/>
        </div>
    </section>
  )
}

export default ScaleContent