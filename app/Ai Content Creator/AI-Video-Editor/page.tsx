"use client";
import { Link } from 'lucide-react';
import React from 'react'

import VideoUsing from './VideosUsing'
import DriveResults from './DriveResults'
import TakeTheWork from './TakeTheWork'
import CheckOut from './CheckOut'
import Asked10 from './Asked10'
import Button from '../components/props/Button';

function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-6xl'>Bulk Create Social Clips With AI</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Video Editor</h2>
                
                <p className='text-xl mb-3'>Stop wasting hours cutting clips—use an AI video editor to instantly turn one video into dozens of social-ready clips.</p>
               

                <div>
                   <Button title="Edit video with AI" />

                </div>
                <div className='bg-green-200 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>

            </div>
                <TakeTheWork/>
                <DriveResults/>
                <VideoUsing/>
                <CheckOut/>
                <Asked10/>
        
    </section>
  )
}

export default Page