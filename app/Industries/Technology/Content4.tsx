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
                <h1 className='text-3xl mb-5'>Turn One Trip Into Weeks Of Engaging Social Content</h1>
                <p className='mb-5'>
                        Make every FAM trip or site visit count by turning it into multiple
                    <span>pieces of content.</span>
                    <br />
                    <span>Our AI repurposing tool automatically transforms your travel videos</span>
                    <span>into short-form clips, carousel posts, and story highlights—each</span>
                    <span>optimized for different platforms</span>
                    <br />
                    <span>Share room tours, destination highlights, local tips, and travel hacks</span>
                    <span>across all your channels without the extra work. What used to take</span>
                    <span>days now takes minutes.</span>
                    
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