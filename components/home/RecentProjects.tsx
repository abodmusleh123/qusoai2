import Link from 'next/link'
import React from 'react'

export default function RecentProjects() {
  return (
    <div className="bg-white rounded-xl shadow-md w-[350px] hover:shadow-xl transition overflow-hidden">
      {/* الصورة */}
      <video
        src='/video.mp4'
    
        width={400}
        height={200}
        className="w-full h-40 object-cover"
      />

      {/* النصوص */}
      <div className="p-4 ">
  
    <Link href="/">
      <h3 className="text-lg hover:bg-black font-semibold cursor-pointer hover:opacity-80 transition">
        
      </h3>
    </Link>
  
    <h3 className=" font-semibold">abod</h3>
  
  
</div>
    </div>
  )
}
