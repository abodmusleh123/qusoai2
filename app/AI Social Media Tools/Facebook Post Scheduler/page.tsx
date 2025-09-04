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
                <h1 className='text-5xl mb-2'>Easily Add Images to Videos</h1>
                
                
                <p className=''>With quso.ai, you can effortlessly overlay images on your videos to</p>
                <p className=''>create engaging and professional content. Whether you want to add</p>
                <p className='mb-2'>logos, photos, or other images, our online tool makes the process simple</p>
                
                  <Button title="Add Images to Videos For FREE" />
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