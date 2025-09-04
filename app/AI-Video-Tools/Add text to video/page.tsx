"use client";
import { Link } from 'lucide-react';
import React from 'react'
import { MdOutlineStar } from "react-icons/md";

import Button from '@/app/components/props/Button';
import CoPilotBuilt from './Repurpose';
import ReadyToMultiply  from './ReadyToCreate';
import ExploreMore from './ExploreMore';
import Explore from './Explore';
import Asked20 from './Asked20';


function Page() {
  return (
    <section className=''>
        <div className='flex justify-center items-center'>

        <div className='w-[80%] flex justify-between '>

                <div>
                <p><Link href=''>Home</Link></p>
                <div className=' mt-10 font-bold'>
                <h1 className='text-5xl mb-2'>Add Text to Videos Easily</h1>
                
                
                <p className=''>Enhance your videos by effortlessly adding text overlays to videos with</p>
                <p className=''>quso.ai. Whether you’re creating content for YouTube, TikTok, Instagram,</p>
                <p className='mb-2'>or any other platform, our AI-powered video text editor makes it simple</p>
                <p className='mb-2'>Customize fonts, colors, and positions to create engaging and</p>
                <p className='mb-2'>professional videos</p>
                
                  <Button title="Add Text to Videos For FRE" />
                <p className='flex mt-2'> <span className='mr-2 flex justify-center items-center text-yellow-500'><MdOutlineStar  /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /></span>Trusted by 4M+ video creators</p>
                </div>

                
                </div>
<div className='bg-green-50 w-[450px] h-[300px] mb-12'>
    
</div>
            </div>
            </div>
            <CoPilotBuilt/>
             <ReadyToMultiply />
             <ExploreMore/>
             <Explore/>
             <Asked20/>
    </section>
  )
}

export default Page