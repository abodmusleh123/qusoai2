import React from 'react'
import Botton from '@/app/components/props/Button';
import Button from '@/app/components/props/Button';
function Content3() {
  return (
    <section className='mt-40'>
         <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Add a Wide Range of Elements</h1>
              <p className='mb-5'>
                     Enhance your videos with high-quality, free stock images from Pexels
                    <span>directly within quso.ai. Access a vast library of professionally curated</span>
                    <span>photos to find the perfect visuals for your project. Save time and</span>
                    <span>elevate your content without the need for external image sources.</span>
                    <span>Whether you need background images, overlays, or thematic photos,</span>
                    <span>Pexels provides a wide selection to suit your needs.</span>
                    <Button title='Add Photo to Video Online'/>
                    
                    
                </p>
              
            </div>
            
        </div>
    </section>
  )
}

export default Content3