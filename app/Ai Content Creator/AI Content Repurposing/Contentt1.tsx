import React from 'react'
import Contentt2 from './Contentt2'
import Contentt3 from './Contentt3'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>Streamline Your Content Workflow With AI</h1>
            <p className='flex justify-center text-5xl'>Content Repurposing by quso.ai</p>
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Multilingual Support</h1>
              <p className='mb-5'>Expand your reach to a global audience with quso.ai’s multilingual <br />capabilities. Create content in various languages effortlessly, like<br />English, Spanish, French and German, allowing you to connect with <br />viewers around the world. This feature is essential for businesses <br />aiming to engage diverse markets and enhance their international</p>
              <button className='p-2 px-3 border-1 rounded-xl '>Repurpose Content in Your Language</button>
            </div>
        </div>
        <Contentt2/>
        <Contentt3/>
        </div>
    </section>
  )
}

export default ScaleContent