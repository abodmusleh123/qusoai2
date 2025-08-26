"use client";
import { Link } from 'lucide-react';
import React from 'react'
import { MdOutlineStar } from "react-icons/md";

import Button from '@/app/components/props/Button';
import PowerUpYour from './PowerUpYour';
import WeveGot from './Readytocreate';
import ExploreMore from './ExploreMore';


function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-5xl'>Scale Your Tech Brand's Social</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Presence Without Increasing Your</h2>
                <h3 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Expenses</h3>
                
                <p className='text-xl mb-3 flex justify-center'>From product launches to technical updates, transform complex tech narratives into engaging social content that</p>
                <p className='flex justify-center mb-5'>resonates with your audience</p>
                

                <div>
                   <Button title="Start creating now
" />
                </div>

                <p className='flex justify-center items-center'> <span className='mr-2 flex justify-center items-center text-yellow-500'><MdOutlineStar  /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /></span>Join 4M+ users and scale your digital presence</p>
                <div className='bg-green-50 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>
            </div>
            <PowerUpYour/>
             <WeveGot/>
             <ExploreMore/>
    </section>
  )
}

export default Page