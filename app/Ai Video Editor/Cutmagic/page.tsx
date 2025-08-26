"use client";
import { Link } from 'lucide-react';
import React from 'react'

import HowToUse from './HowToUse'
import Xviewer from './Xviewer'
import CheckOut from './CheckOut'
import Asked13 from './Asked16'
import Button from '../components/props/Button';
import Delivers100 from '../AI-Filler-Word-Removal/Delivers100%';

function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-6xl'>One-click silence and filler-word</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">removal</h2>
                
                <p className='text-xl mb-3 flex justify-center'>Instantly chop out annoying 'ums,' 'uhs,' and pauses with a filler word remover—making your videos more succinct and</p>
                <p className='flex justify-center mb-5'>engaging.</p>

                <div>
                   <Button title="Clean audio now" />

                </div>
                <div className='bg-purple-100 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>

            </div>
                <Delivers100/>
                <Xviewer/>
                <HowToUse/>
                <CheckOut/>
                <Asked13/>
        
    </section>
  )
}

export default Page