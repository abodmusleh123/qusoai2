"use client";
import { Link } from 'lucide-react';
import React from 'react'

import HowToUse from './HowToUse'
import StreamlinedStory from './StreamlinedStory'
import Tellstories from './Tellstories'
import CheckOut from './CheckOut'
import Asked14 from './Asked14'
import Button from '../components/props/Button';

function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-6xl'>Elevate your storytelling with</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">quso.ai’s B-Roll Library</h2>
                
                <p className='text-xl mb-3'>Drop in quick, engaging B Rolls to hold attention, boost watch time, and drive your point home. No hunting, no hassle—</p>
                <p className='flex justify-center mb-5'>just instant, effective content.</p>

                <div>
                   <Button title="Add B-Roll to your video" />

                </div>
                <div className='bg-[#E0F7FA] w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>

            </div>
                <StreamlinedStory/>
                <Tellstories/>
                <HowToUse/>
                <CheckOut/>
                <Asked14/>
        
    </section>
  )
}

export default Page