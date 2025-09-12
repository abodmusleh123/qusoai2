import ToolsHero from '@/components/props/ToolsHero'
import VideoCard from '@/components/props/Video'

import React from 'react'
import {  AIRedditContenttitles, clipgoat, numbercart,  RedditPosttoVideotitles,  videos } from '../constants/Data'
import Numbercart from '@/components/props/Numbercart'
import FeatureCard from '@/components/props/FeatureCard'
import Readytotry from '@/components/Readytotry'

function page() {
  return (
    <section className='flex justify-center w-full'>
        <div>

            <div>
                 {RedditPosttoVideotitles.map((RedditPosttoVideotitles, index) => (
                                  <ToolsHero
                                    key={index}
                                        title={RedditPosttoVideotitles.title}
                                        image={RedditPosttoVideotitles.image}
                                        description={RedditPosttoVideotitles.description}
                                    
                                  />
                                ))}
            </div>

            <div className='flex flex-col justify-center items-center'>

          <h1 className='text-4xl py-10 font-bold'>Viral videos created with Reddit Post to Video with a Minecraft Background</h1>
          <div className=" w-[90%]  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 ">
                {videos.map((video) => (
                  <VideoCard
                    key={video.id}
                    src={video.src}
                    
                  />
                ))}
              </div>

              <h1 className='flex justify-center py-10'>
                Viral videos created with Reddit Post to Video with a Minecraft Background
              </h1>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
                    {numbercart.map((feature, index) => (
                      <Numbercart
                        key={index}
                        title={feature.title}
                        title2={feature.number}
                        description={feature.description}
                      />
                    ))}
                  </div>
                  <h1 className='text-4xl pt-10 font-bold flex justify-center'>ClipGOAT Features</h1>
                  <p className='flex py-5 justify-center'>
                    <span>Discover all the powerful features that make ClipGOAT the ultimate platform for </span>
                    <span>content creators</span>
                    </p>
                    
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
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