import React from 'react'
import Button from '../../components/props/Button'

function Content2() {
  return (
    <section className='mt-40'>
        
             <div >
                <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
                <h1 className='text-3xl mb-5'>Upload Your Own Fonts</h1>
                <p className='mb-5'>
                       Personalize your content like never before by uploading
                    <span>your own fonts. Whether it's for videos, social media</span>
                    <span>graphics, or marketing materials, using custom fonts</span>
                    <span>helps maintain brand consistency and style. Upload and</span>
                    <span>integrate your preferred fonts seamlessly to create</span>
                    <span>unique, polished designs that align perfectly with your</span>
                    <span>brand identity.</span>
                    <Button title='Add Text to Video Free'/>
                </p>
                
            </div>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            </div>
        </div>
        
    </section>
  )
}

export default Content2