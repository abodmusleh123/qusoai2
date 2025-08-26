"use client";
import { Link } from 'lucide-react';
import React from 'react'

import GenerateSocial from './GenerateSocial'
import Automatically from './Automatically'
import ReachMore from './ReachMore'
import CheckOut from './CheckOut'
import Asked7 from './Asked9'
import Button from '../components/props/Button';

function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-6xl'>Generate Captions and Hashtags</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">That Increases Engagement</h2>
                
                <p className='text-xl mb-3'>Stop losing views because your captions and hashtags miss the mark. AI social captions instantly create clear, engaging</p>
                <p className='flex justify-center mb-5'>text and hashtags that get you noticed, boost your reach, and make your content accessible to everyone.</p>

                <div>
                   <Button title="Create Captions and Hashtags with AI" />

                </div>
                <div className='bg-green-200 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>

            </div>
                <ReachMore/>
                <Automatically/>
                <GenerateSocial/>
                <CheckOut/>
                <Asked7/>
        
    </section>
  )
}

export default Page