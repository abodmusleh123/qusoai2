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
                <h1 className='text-3xl mb-5'>Boost Sales With AI-Powered Social Captions And Hashtags</h1>
                <p className='mb-5'>
                        Write converting social media captions in seconds. Our AI analyzes
                    <span>your products, target audience, and top-performing posts to generate</span>
                    <span>engaging captions that drive action. From product descriptions to</span>
                    <span>calls-to-action, create copy that turns browsers into buyers.</span>
                    
                </p>
                
            </div>
            </div>
            <div className='flex justify-center my-5'>
            <Botton title="Start editing now" />
            </div>
        </div>
        
    </section>
  )
}

export default Content4