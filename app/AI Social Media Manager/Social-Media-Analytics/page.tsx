"use client";
import { Link } from 'lucide-react';
import React from 'react'

import UseSocialMedia from './UseSocialMedia'
import Allinone from './Allinone'

import CheckOut from './Check-Out'
import Asked8 from './Asked8'
import Button from '../components/props/Button';
import UnderstandYourSocial from './UnderstandYourSocial';

function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-6xl'>Track, Measure, and Optimize</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Your Social Media Performance</h2>
                
                <p className='text-xl mb-3'>Stop guessing if your content hits—AI social media analytics shows exactly what's resonating and what's not. Instantly</p>
                <p className='flex justify-center mb-5'>see which posts crush, understand your audience deeply, and optimize fast.</p>

                <div>
                   <Button title="Start Tracking Your Social Media Analytics Today" />

                </div>
                <div className='bg-green-200 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>

            </div>
                <UnderstandYourSocial/>
                <Allinone/>
                <UseSocialMedia/>
                <CheckOut/>
                <Asked8/>
        
    </section>
  )
}

export default Page