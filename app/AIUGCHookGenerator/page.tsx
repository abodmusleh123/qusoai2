import ToolsHero from '@/components/props/ToolsHero'
import VideoCard from '@/components/props/Video'

import React from 'react'
import {   AIUGCHookGeneratortitles, AIUGCHooknumber, AIUGCHookvideos, clipgoat,  } from '../constants/Data'
import Numbercart from '@/components/props/Numbercart'
import FeatureCard from '@/components/props/FeatureCard'
import Readytotry from '@/components/Readytotry'

function page() {
  return (
    <section className='flex justify-center w-full'>
        <div>

            <div>
                
                {AIUGCHookGeneratortitles.map((AIUGCHookGeneratortitles, index) => (
                  <ToolsHero
                    key={index}
                        title={AIUGCHookGeneratortitles.title}
                        image={AIUGCHookGeneratortitles.image}
                        description={AIUGCHookGeneratortitles.description}
                    
                  />
                ))}
              
                
            </div>

            <div className='flex flex-col justify-center items-center'>

          <h1 className='text-4xl py-10 font-bold'>Viral videos created with AI UGC Hook Generator</h1>
          <div className=" w-[90%]  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6  ">
                {AIUGCHookvideos.map((AIUGCHookvideos) => (
                  <VideoCard
                    key={AIUGCHookvideos.id}
                    src={AIUGCHookvideos.src}
                    
                  />
                ))}
              </div>
              <h1 className='flex justify-center text-4xl py-10 font-bold'>How AI UGC Hook Generator Works</h1>
              <div className="w-[70%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6  ">
                    {AIUGCHooknumber.map((AIUGCHooknumber, index) => (
                      <Numbercart
                        key={index}
                        title={AIUGCHooknumber.title}
                        title2={AIUGCHooknumber.number}
                        description={AIUGCHooknumber.description}
                      />
                    ))}
                  </div>
                  <h1 className='text-4xl pt-10 font-bold flex justify-center'>ClipGOAT Features</h1>
                  <p className='flex py-5 justify-center'>
                    <span>Discover all the powerful features that make ClipGOAT the ultimate platform for </span>
                    <span>content creators</span>
                    </p>
                    
                  <div className="w-[70%] grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
                        {clipgoat.map((feature, index) => (
                          <FeatureCard
                            key={index}
                            image={feature.image}
                            title={feature.title}
                            
                            description={feature.description}
                          />
                        ))}
                      </div>
                      <Readytotry />
            </div>
        </div>
    </section>
  )
}

export default page