import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>Streamline your video editing experience with CutMagic</h1>
            
            
            
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Save 2X Time</h1>
              <p className='mb-5'>
                    Boost your editing speed with CutMagic's automatic scene detection,
                    <span>saving you valuable time. Focus more on creativity and less on</span>
                    <span>manual editing tasks. By automating the detection of scene changes,</span>
                    <span>CutMagic enables you to edit videos more efficiently, allowing you to</span>
                    <span>produce content faster and meet deadlines more easily. Note that</span>
                    <span>CutMagic works best for clips under 3 minutes.</span>
                </p>
              <button className='p-2 px-3 border-1 rounded-xl '>
                    Speed up editing with CutMagic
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