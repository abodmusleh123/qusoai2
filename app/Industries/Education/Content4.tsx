import { Bot } from 'lucide-react'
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
                <h1 className='text-3xl mb-5'>Cut Hours of Video Editing With One-Click Content Repurposing</h1>
                <p className='mb-5'>
                        Take your full-length lectures, workshop recordings, or campus
                    <span>events and automatically turn them into short-form videos, social</span>
                    <span>posts, and blog content. queso.ai identifies key moments, creates</span>
                    <span>perfect clips, and optimizes each piece for different platforms.</span>
                    
                </p>
                
            </div>
            </div>
            <div className='flex justify-center my-5'>
            <Botton title="Scale Your Social Media For Free" />
            </div>
        </div>
        
    </section>
  )
}

export default Content2