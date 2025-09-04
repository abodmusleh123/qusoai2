import React from 'react'
import Video from './props/Video'

export default function VideoCart() {
 const videos = [
    { id: 1, src: "/video.mp4",  },
    { id: 2, src: "/video.mp4",   },
    { id: 3, src: "/video.mp4",  },
    { id: 4, src: "/video.mp4",  },
    { id: 5, src: "/video.mp4",   },
    { id: 6, src: "/video.mp4",  },
  ];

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
