"use client";
import { Link } from 'lucide-react';
import React from 'react'

import HowtoUseIntelliclips from './HowtoUseIntelliclips'
import OfTheContent from './OfTheContent'
import Capturethetrue from './Capturethetrue'
import CheckOut from './CheckOut'
import Asked11 from './Asked12'
import Button from '../components/props/Button';

function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-6xl'>AI-Powered One-Click AI Video</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Subtitle Generator</h2>
                
                <p className='text-xl mb-3'>Use an AI subtitle generator to instantly caption your videos with 99% accuracy, auto-translates them, and keeps viewers</p>
                <p className='flex justify-center mb-5'>hooked longer.</p>

                <div>
                   <Button title="Caption with quso.ai" />

                </div>
                <div className='bg-purple-100 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>

            </div>
                <Capturethetrue/>
                <OfTheContent/>
                <HowtoUseIntelliclips/>
                <CheckOut/>
                <Asked11/>
        
    </section>
  )
}

export default Page