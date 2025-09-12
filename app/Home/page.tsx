import Sidebar from '@/components/home/Sidebar'
import FeatureCard from '@/components/home/FeatureCard'
import React from 'react'
import { featurescartHome, GetVideocart } from '../constants/Data'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import Image from 'next/image'
import ButtonSocial from '@/components/home/ButtonSocial'
import RecentProjects from '@/components/home/RecentProjects'
import Getstarted from '@/components/home/Getstarted'
import { GoArrowUpRight } from 'react-icons/go'

export default function Page() {
  return (
    <section className="flex ">
      
        
        <div>
          <Sidebar />
        </div>
       
          <div>

            <div className='flex  items-center  border-b-2 justify-between'>
                <h1 className='py-5 '>👋 Hey  let's get started!</h1>
                <div  className='flex gap-2 py-5 '>
                  <Link href="/" className="w-full duration-300 ease-in-out p-3 flex items-center justify-center gap-2 bg-gradient-to-r bg-white  text-black font-medium  rounded-lg shadow-md hover:opacity-90 transition">
                    <Plus size={18} /> invite
                  </Link>
                  <Link href="/" className="w-full flex p-3 items-center justify-center gap-2 bg-gradient-to-r bg-[#91f0e3] text-white font-medium py-3 rounded-lg shadow-md hover:opacity-90 transition">
                    <Plus size={18} /> Upgrade
                  </Link>
                  <Link href="/" className="w-full  flex p-4 items-center justify-center gap-2 bg-gradient-to-r bg-black text-white font-medium py-3 rounded-lg shadow-md hover:opacity-90 transition">
                    <Plus size={18} /> NewProject
                  </Link>
                  
                   <Image
                            src="/profile.jpg" // غيرها لصورة البروفايل عندك
                            alt="Profile"
                            width={32}
                            height={32}
                            className="rounded-full"
                          />
                </div>
            </div>
            
            <div className='w-full flex justify-center'>
              <div className=''>

                <div className='flex justify-center py-20'>
            <ButtonSocial />
          </div>

        <div className="grid grid-cols-1 md:grid-cols-2   lg:grid-cols-4  gap-6 ">
          {featurescartHome.map((feature, index) => (
            <FeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
              image={feature.image}
            />
          ))}
        </div>

        <h1 className='py-5'>Recent Projects</h1>

        <div>
            <RecentProjects />
            
        </div>
        <h1 className='py-10 text-[20px]'>Get started</h1>
        <div className='grid grid-cols-1 pb-5 md:grid-cols-2 lg:grid-cols-3'>
          {GetVideocart.map((video, index) => (
            <Getstarted
            key={index}
          title={video.title}
          description={video.description}
          duration={video.duration}
          thumbnail={video.thumbnail}
          
            />
          ))}
        </div>

        <div className='text-sm py-5 flex justify-between bg-white text-black rounded-2xl p-5'>
          <div>
          <h1 className=''>Master quso.ai with in-depth guidance</h1>
          <p className='text-gray-500'>Discover tips & features to grow online faster</p>
          </div>

          <a href="" className='border-1 p-1 rounded-lg flex items-center'>Start watching <GoArrowUpRight /></a>
        </div>
              </div>
            </div>

          
          </div>
      
    </section>
  )
}
