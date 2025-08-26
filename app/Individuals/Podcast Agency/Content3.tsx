import React from 'react'
import Botton from '@/app/components/props/Button';
function Content3() {
  return (
    <section className='mt-40'>
         <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Multiple Language Support</h1>
              <p className='mb-5'>
                     quso.ai supports multiple languages, including English,
                    <span>French, Spanish, and German. This feature allows you to</span>
                    <span>reach a global audience by providing subtitles and</span>
                    <span>transcripts in different languages. By making your</span>
                    <span>content accessible to non-English speakers, you can</span>
                    <span>expand your listener base and increase engagement.</span>
                    <span>This multilingual support is perfect for podcasting</span>
                    <span>agencies looking to grow their international presence.</span>
                </p>
              
            </div>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            
        </div>
    </section>
  )
}

export default Content3