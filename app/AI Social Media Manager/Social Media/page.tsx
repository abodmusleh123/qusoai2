"use client";
import { Link } from 'lucide-react';
import React from 'react'

import OurSocial from './OurSocial'
import ExpandYourReach from './ExpandYourReach'
import ScheduleYour from './ScheduleYour'
import Asked6 from './Asked6'
import CheckOut from './CheckOut'
import Button from '../components/props/Button';

function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-6xl'>Save Hours—Schedule All Your</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Social Media Posts in One Go</h2>
                <p className='text-xl mb-3'>A social media scheduler handles your posts automatically—plan, preview, and publish everywhere from one place.</p>
                

                <div>
                    <Button title="Schedule with quso.ai"/>

                </div>
                <div className='bg-green-200 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>

            </div>
                <OurSocial/>
                <ExpandYourReach/>
                <ScheduleYour/>
                <CheckOut/>
                <Asked6/>
        
    </section>
  )
}

export default Page