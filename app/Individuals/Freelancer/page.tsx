"use client";
import { Link } from 'lucide-react';
import React from 'react'
import { MdOutlineStar } from "react-icons/md";

import Button from '@/app/components/props/Button';
import HowSocialMedia from './HowSocialMedia';
import ReadyToScale  from './ReadyToScale';
import ExploreMore from './ExploreMore';


function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-5xl'>Social Media Tools That Help</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Freelancers Earn More by Doing Less</h2>
                <h3 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Coach</h3>
                
                <p className='flex justify-center'>Stop juggling between countless tools and endless tasks. Create, schedule, and analyze content across all platforms—all</p>
                <p className='flex justify-center'>while cutting your work hours in half.</p>
                
                <div>
                   <Button title="Start Creating for free
" />
                </div>

                <p className='flex justify-center items-center'> <span className='mr-2 flex justify-center items-center text-yellow-500'><MdOutlineStar  /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /></span>Join 4m+ users and scale your digital presence</p>
                <div className='bg-green-50 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>
            </div>
            <HowSocialMedia/>
             <ReadyToScale/>
             <ExploreMore/>
    </section>
  )
}

export default Page