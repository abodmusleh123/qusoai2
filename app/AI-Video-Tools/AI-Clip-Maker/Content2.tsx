import React from 'react'
import Button from '../../components/props/Button'

function Content2() {
  return (
    <section className='mt-40'>
        
             <div >
                <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
                <h1 className='text-3xl mb-5'>Add Any Image Format</h1>
                <p className='mb-5'>
                       With quso.ai, you can upload images in any format,
                    <span>including JPEG, PNG, GIF, and more. This flexibility</span>
                    <span>allows you to use your preferred image types without</span>
                    <span>worrying about compatibility issues, making your editing</span>
                    <span>process smooth and hassle-free.</span>
                    
                    <Button title='Add Image to Video Now'/>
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