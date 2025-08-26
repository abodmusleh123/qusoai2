import { Link } from 'lucide-react'
import React from 'react'
import Button from '../components/props/Button'
import AiVideo from './AiVideo'
import Content1 from './Content1'
import GenerateVideos from './GenerateVideos'
import FeaturesSection from '../AIContentCreator/FeaturesSection'

function page() {
  return (
    <section className=''>
        <div className='flex justify-center'>

        <div className='w-[60%]'>

                <p><Link href=''>Home</Link></p>
                <div className='flex flex-col items-center justify-center mt-10 font-bold'>
                <h1 className='text-6xl'>Turn Ideas Into High-Quality</h1>
                <h2 className=" mb-4 text-4xl sm:text-2xl lg:text-4xl lg:leading-normal ">Videos in Seconds</h2>
                <p className='text-xl mb-3'>Stop spending hours filming and editing. An AI video generator takes your ideas—text, trends, or scripts—and instantly <br />creates high-quality videos ready for TikTok, Instagram, and YouTube. Scale your content fast, without hiring editors or</p>
                <p className='flex justify-center mb-5'>getting stuck in production.</p>

                <div>
                    <Button title="Generate AI Video for Free"/>

                </div>
                <div className='bg-amber-400 w-[850px] h-[500px] mb-12'>
                    
                </div>
                </div>
            </div>

            </div>
              
        <AiVideo/>
        <Content1/>
        <GenerateVideos/>
        <FeaturesSection/>
    </section>
  )
}

export default page