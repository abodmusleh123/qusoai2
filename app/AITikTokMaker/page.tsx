import ToolsHero from '@/components/props/ToolsHero'
import VideoCard from '@/components/props/Video'

import React from 'react'
import {  AITikTokMakertitles, clipgoat,  numberfour, videos } from '../constants/Data'
import { AiClipMakertitles } from '@/app/constants/Data'
import Numbercart from '@/components/props/Numbercart'
import FeatureCard from '@/components/props/FeatureCard'
import Readytotry from '@/components/Readytotry'

function page() {
  return (
    <section className='flex justify-center w-full'>
        <div>

            <div>
                
                {AITikTokMakertitles.map((AITikTokMakertitles, index) => (
                  <ToolsHero
                    key={index}
                        title={AITikTokMakertitles.title}
                        image={AITikTokMakertitles.image}
                        description={AITikTokMakertitles.description}
                    
                  />
                ))}
              
                
            </div>

            <div className='flex flex-col justify-center items-center'>

          <h1 className='text-4xl py-10 font-bold'>Viral videos created with AI Clip Maker</h1>
          <div className=" w-[90%]  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6  ">
                {videos.map((video) => (
                  <VideoCard
                    key={video.id}
                    src={video.src}
                    
                  />
                ))}
              </div>
              <h1 className='flex justify-center text-4xl py-10 font-bold'>How AI Clip Maker Works</h1>
              <div className="w-[70%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6  ">
                    {numberfour.map((numberfour, index) => (
                      <Numbercart
                        key={index}
                        title={numberfour.title}
                        title2={numberfour.number}
                        description={numberfour.description}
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