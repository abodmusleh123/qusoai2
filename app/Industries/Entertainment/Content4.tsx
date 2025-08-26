import { Bot } from 'lucide-react'
import React from 'react'
import Botton from '@/app/components/props/Button';

function Content4() {
  return (
    <section className='mt-40'>
        
             <div >
                <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
                <h1 className='text-3xl mb-5'>One Content Piece, Endless Entertainment Assets</h1>
                <p className='mb-5'>
                       Multiply your content output without multiplying your effort. quso.ai’s
                    <span>repurposing tool turns your entertainment content into a complete</span>
                    <span>social media package. Create weeks of engaging content from a</span>
                    <span>single source, keeping your social presence active while saving</span>
                    <span>countless production hours.</span>
                    
                </p>
                
            </div>
            </div>
            <div className='flex justify-center my-5'>
            <Botton title="Start creating for free" />
            </div>
        </div>
        
    </section>
  )
}

export default Content4