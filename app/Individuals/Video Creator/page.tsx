"use client";
import { Link } from 'lucide-react';
import React from 'react'
import { MdOutlineStar } from "react-icons/md";

import Button from '@/app/components/props/Button';
import YourAllInOne from './YourAllInOne';
import ReadyToMultiply  from './ReadyToMultiply';
import ExploreMore from './ExploreMore';


function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-5xl'>10X Your Video Content Output</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Without Sacrificing Quality Or</h2>
                <h3 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Creativity</h3>
                <p className='flex justify-center'>Create, schedule, and analyze high-performing content across all channels while staying true to your creative vision.</p>
                
                <div>
                   <Button title="Start creating for free
" />
                </div>

                <p className='flex justify-center items-center'> <span className='mr-2 flex justify-center items-center text-yellow-500'><MdOutlineStar  /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /></span>Join 4m+ users and scale your digital presence</p>
                <div className='bg-green-50 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>
            </div>
            <YourAllInOne/>
             <ReadyToMultiply />
             <ExploreMore/>
    </section>
  )
}

export default Page