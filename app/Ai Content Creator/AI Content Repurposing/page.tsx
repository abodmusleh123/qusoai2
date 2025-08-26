"use client";
import { Link } from 'lucide-react';
import React from 'react'
import Button from '../components/props/Button';
import OurAi from './OurAi';
import Repurpose from './Repurpose';
import Features from './Features';
import Contentt1 from './Contentt1';
import Asked3 from './Asked3';




function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-6xl'>2X Your Content Production</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">With AI Repurposing</h2>
                <p className='text-xl mb-3'>Double your content output instantly using AI content repurposing. Upload once, automatically clip highlights, resize for</p>
                <p className='flex justify-center mb-5'>every platform, and post everywhere without extra effort.</p>

                <div>
                    <Button title="Repurpose your content" />

                </div>
                <div className='bg-amber-400 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>
            </div>
                <OurAi/>
                <Contentt1/>
                <Repurpose/>
                <Features/>
                <Asked3/>
    </section>
  )
}

export default Page