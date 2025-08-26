"use client";
import { Link } from 'lucide-react';
import React from 'react'
import Button from '../components/props/Button';



function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-6xl'>Bring AI Influencers to Life</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Without Breaking the Bank</h2>
                <p className='text-xl mb-3'>Pick an AI avatar, plug in your script, and deliver engaging content that drives sales and scales your brand without the</p>
                <p className='flex justify-center mb-5'>production hassle.</p>

                <div>
                    <Button title="Start Creating Videos With AI Influencer Today" />

                </div>
                <div className='bg-amber-400 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>

            </div>
                
        
    </section>
  )
}

export default Page