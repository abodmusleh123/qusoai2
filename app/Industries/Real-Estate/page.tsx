"use client";
import { Link } from 'lucide-react';
import React from 'react'
import { MdOutlineStar } from "react-icons/md";

import Button from '@/app/components/props/Button';
import SocialMedia from './SocialMedia';
import HaveAreal from './HaveAreal';
import ExploreMore from './ExploreMore';


function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-5xl'>Generate 3X More Leads With AI To</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Become a Top Realtor</h2>
                
                <p className='text-xl mb-3 flex justify-center'>quso.ai is the easiest way for real estate professionals to grow their social media to attract new clients and increase their</p>
                <p className='flex justify-center mb-5'>business.</p>

                <div>
                   <Button title="Make A Real-Estate Video For Free" />
                </div>

                <p className='flex justify-center items-center'> <span className='mr-2 flex justify-center items-center text-yellow-500'><MdOutlineStar  /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /></span>Join 4M+ users and scale your digital presence</p>
                <div className='bg-purple-100 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>
            </div>
            <SocialMedia/>
             <HaveAreal/>
             <ExploreMore/>
    </section>
  )
}

export default Page