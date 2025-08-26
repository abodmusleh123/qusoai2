"use client";
import { Link } from 'lucide-react';
import React from 'react'

import Howtogenerate from './Howtogenerate'
import TakeFull from './TakeFull'
import CreateCustom from './CreateCustom'
import CheckOut from './CheckOut'
import Asked13 from './Asked13'
import Button from '../components/props/Button';

function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-6xl'>Custom Clip - Tailormade Video</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Content</h2>
                
                <p className='text-xl mb-3'>Instantly create custom clips from timestamps or transcripts—no editing experience needed. Generate clips that hit</p>
                <p className='flex justify-center mb-5'>exactly how you want, when you want, on every single platform.</p>

                <div>
                   <Button title="Create custom clip" />

                </div>
                <div className='bg-purple-100 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>

            </div>
                <TakeFull/>
                <CreateCustom/>
                <Howtogenerate/>
                <CheckOut/>
                <Asked13/>
        
    </section>
  )
}

export default Page