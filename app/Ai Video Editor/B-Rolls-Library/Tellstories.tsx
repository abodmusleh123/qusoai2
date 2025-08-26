import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>Tell stories with a flair using quso.ai’s B-Rolls Library</h1>
            
            
            
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Drag and drop stock footage in one click</h1>
              <p className='mb-5'>Bid farewell to the days of disjointed editing. With quso editor's<br />integrated B-roll library, every premium visual you need is just a click<br /> away, ready to amplify your narrative.</p>
              <button className='p-2 px-3 border-1 rounded-xl '>
                    Try our B-Roll Library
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