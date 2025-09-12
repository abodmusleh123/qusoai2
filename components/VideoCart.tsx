import React from 'react'
import Video from './props/Video'
import { videos } from '../app/constants/Data'

export default function VideoCart() {
 

  return (
    <section className='flex w-full justify-center  my-5'>
        <div className='w-[90%]'>
           <div className="  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 ">
      {videos.map((video) => (
        <Video
          key={video.id}
          src={video.src}
          
        />
      ))}
    </div>
        </div>
    </section>
  )
}
