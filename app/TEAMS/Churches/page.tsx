"use client";
import { Link } from 'lucide-react';
import React from 'react'
import { MdOutlineStar } from "react-icons/md";

import Button from '@/app/components/props/Button';
import PurposeBuilt from './PurposeBuilt';
import ReadyToCreate from './ReadyToCreate';
import ExploreMore from './ExploreMore';


function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-5xl'>Share Powerful Stories & Boost Your</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Church Growth With a Click</h2>
                <p className='flex justify-center'>quso.ai is the ultimate creative companion for churches, providing unlimited access to a vast suite of social media tools</p>
                <p className='flex justify-center'>designed to grow your church digitally.</p>
                <div>
                   <Button title="Create a sermon clip for FREE
" />
                </div>

                <p className='flex justify-center items-center'> <span className='mr-2 flex justify-center items-center text-yellow-500'><MdOutlineStar  /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /></span>Join 4m+ users and scale your digital presence</p>
                <div className='bg-green-50 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>
            </div>
            <PurposeBuilt/>
             <ReadyToCreate/>
             <ExploreMore/>
    </section>
  )
}

export default Page