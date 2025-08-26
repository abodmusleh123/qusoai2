"use client";
import { Link } from 'lucide-react';
import React from 'react'
import { MdOutlineStar } from "react-icons/md";

import Button from '@/app/components/props/Button';
import CreateViral from './CreateViral';
import ReadyToCreate from '../Education/ReadyToCreate';
import ExploreMore from '../Real-Estate/ExploreMore';


function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-5xl'>Convert Visitors Into Customers With</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Social Media Tools for E-commerce</h2>
                
                <p className='text-xl mb-3 flex justify-center'>Stop struggling with countless apps to create, manage, and scale your e-commerce content.</p>
                <p className='flex justify-center mb-5'>business.</p>

                <div>
                   <Button title="Start selling more today

" />
                </div>

                <p className='flex justify-center items-center'> <span className='mr-2 flex justify-center items-center text-yellow-500'><MdOutlineStar  /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /></span>Join 4M+ users and scale your digital presence</p>
                <div className='bg-green-50 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>
            </div>
            <CreateViral/>
             <ReadyToCreate/>
             <ExploreMore/>
    </section>
  )
}

export default Page