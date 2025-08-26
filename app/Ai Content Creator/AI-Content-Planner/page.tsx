"use client";
import { Link } from 'lucide-react';
import React from 'react'

import PlanSocialMedia from './PlanSocialMedia'
import ManageAllYour from './ManageAllYour'
import SocialMedia from './SocialMedia'
import CheckOut from './CheckOut'
import Asked7 from './Asked7'
import Button from '../components/props/Button';

function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-6xl'>Plan, Schedule, and Organize</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Your Social Media Content With</h2>
                <h3 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Ease</h3>
                <p className='text-xl mb-3'>An AI content planner gives you a clean, visual calendar to easily plan and schedule your posts, know exactly what's</p>
                <p className='flex justify-center mb-5'>going out when, and stay consistent without the headaches.</p>

                <div>
                   <Button title="Plan Your Social Media Posts" />

                </div>
                <div className='bg-green-200 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>

            </div>
                <SocialMedia/>
                <ManageAllYour/>
                <PlanSocialMedia/>
                <CheckOut/>
                <Asked7/>
        
    </section>
  )
}

export default Page