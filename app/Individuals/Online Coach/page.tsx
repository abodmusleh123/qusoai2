"use client";
import { Link } from 'lucide-react';
import React from 'react'
import { MdOutlineStar } from "react-icons/md";

import Button from '@/app/components/props/Button';
import SocialMedia from './SocialMedia';
import WantToCreate  from './WantToCreate';
import ExploreMore from './ExploreMore';


function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-5xl'>Generate 2X More Leads with quso.ai</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">to Become a World-Class Online</h2>
                <h3 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Coach</h3>
                
                <p className='flex justify-center'>quso.ai is the fastest way for online coaches to boost their social media presence, get new clients, and grow their</p>
                <p className='flex justify-center'>business to unprecedented heights.</p>
                
                <div>
                   <Button title="Make a coaching video for FREE
" />
                </div>

                <p className='flex justify-center items-center'> <span className='mr-2 flex justify-center items-center text-yellow-500'><MdOutlineStar  /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /></span>Join 4m+ users and scale your digital presence</p>
                <div className='bg-green-50 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>
            </div>
            <SocialMedia/>
             <WantToCreate/>
             <ExploreMore/>
    </section>
  )
}

export default Page