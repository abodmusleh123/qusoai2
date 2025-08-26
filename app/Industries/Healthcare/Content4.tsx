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
                <h1 className='text-3xl mb-5'>Cut Hours of Video Editing With One-Click Content Repurposing</h1>
                <p className='mb-5'>
                        Convert one long-form health video into multiple formats—from short
                    <span>social videos to informative carousel posts. Our AI identifies key</span>
                    <span>points, creates perfectly sized clips, and optimizes each piece for</span>
                    <span>different platforms.</span>
                    
                </p>
                
            </div>
            </div>
            <div className='flex justify-center my-5'>
            <Botton title="Start Creating For Free" />
            </div>
        </div>
        
    </section>
  )
}

export default Content4