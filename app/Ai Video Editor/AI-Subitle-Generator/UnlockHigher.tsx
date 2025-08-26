import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center'>Unlock Higher Video Engagement With quso.ai’s AI</h1>
            <h1 className='text-5xl flex justify-center'>Subtitle Generator </h1>
            
          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>
Go Multilingual</h1>
              <p className='mb-5'>Expand your global reach by utilizing quso.ai’s multi-language subtitle<br />support. Our AI-powered video caption generator supports a wide<br />range of languages, including English, French, Spanish and German, <br />ensuring your videos can cater to international audiences. With <br />automatic translations, you make your content globally accessible, <br />opening doors to new markets and viewers worldwide.</p>
              <button className='p-2 px-3 border-1 rounded-xl '>
                    Translate Your Video Subtitles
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