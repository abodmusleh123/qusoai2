import React from 'react'
import Botton from '@/app/components/props/Button';
function Content2() {
  return (
    <section className='mt-40'>
        
             <div >
                <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
                <h1 className='text-3xl mb-5'>Create Weeks Of Content From A Single Content Piece</h1>
                <p className='mb-5'>
                        Our AI content repurposing tool transforms one piece of content into
                    <span>dozens of engaging posts automatically. Save thousands on content</span>
                    <span>creation while maintaining a consistent presence across all channels.</span>
                    
                </p>
                
            </div>
            </div>
             <div className='flex justify-center my-5'>
            <Botton title="Start creating impact" />
            </div>
        </div>
        
    </section>
  )
}

export default Content2