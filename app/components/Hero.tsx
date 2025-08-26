'use client';

import Link from 'next/link'
import React from 'react'
import { TypeAnimation } from 'react-type-animation';

function Hero() {
  return (
    <section className='w-full flex justify-center'>
        <div className='w-[80%] flex flex-col items-center justify-center'>
            <div className='hover:border-1 hover:duration-300 rounded-2xl p-2  flex items-center justify-center bg-gray-100 hover:bg-gray-200 duration-300'>
                <Link href="" ><span className='bg-white rounded-4xl p-1 hover:bg-black hover:text-white duration-300'>New</span> vidyo.ai is now a part of quso.ai🎇<span className='hover:ml-2 duration-300 delay-150'>➔</span></Link>
            </div>

            <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-5xl'>Social Media AI that</h1>
               <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">
                <TypeAnimation
                    sequence={[
                    "Saves You Money", 
                    1000,
                    "Edits Your Videos", 
                    1000,
                    "Writes Your Content", 
                    1000,
                    "Boosts Your Views", 
                    1000,
                    "Saves You Time", 
                    1000,
                    "Grows You Online", 
                    1000,
                    "Makes Content Easy", 
                    1000,
                    ]}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                />
                </h2>
                <p className='text-xl mb-10'>Boost social growth & efficiency by 10x with our all-in-one social media AI.</p>

                <div>
                    <button
                        className="border p-5 rounded-lg text-white bg-black hover:bg-[#A89F94] duration-300"
                        style={{
                            boxShadow: 'inset 0 3px 8px rgba(255, 255, 255, 0.8)',
                        }}
                        >
                        Get Started Free
                        </button>

                </div>
            </div>
        </div>
    </section>
  )
}

export default Hero