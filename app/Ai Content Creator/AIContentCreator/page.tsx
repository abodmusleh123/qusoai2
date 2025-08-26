"use client";
import { Link } from 'lucide-react';
import React from 'react'
import ToolEffortless from './ToolEffortless';
import ScaleContent from './ScaleContent';
import VideoContent from './VideoContent';
import FeaturesSection from './FeaturesSection';
import Asked2 from './Asked2';


function Page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-6xl'>AI Content Creator That Turns</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Ideas Into Content Instantly</h2>
                <p className='text-xl mb-3'>Turn text into videos effortlessly—speed up content creation, attract more subscribers, and drive views and growth using</p>
                <p className='flex justify-center mb-5'>one powerful AI marketing team.</p>

                <div>
                    <button
                        className="border p-5 rounded-lg text-white mb-5 bg-black hover:bg-[#A89F94] duration-300"
                        style={{
                            boxShadow: 'inset 0 3px 8px rgba(255, 255, 255, 0.8)',
                        }}
                        >
                        Get Started Free
                        </button>

                </div>
                <div className='bg-amber-400 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>

            </div>
                <ToolEffortless/>
                <ScaleContent/>
                <VideoContent/>
                <FeaturesSection/>
                <Asked2/>
        
    </section>
  )
}

export default Page