"use client";
import { useState } from "react";
type VideoCardProps = {
  src: string;
  
};
export default function VideoCard({ src, }: VideoCardProps) {
  const [showControls, setShowControls] = useState(false);

  return (
   

    <div className="flex justify-center ">

      <video
        src={src}
        className="w-[250px] h-[400px] rounded-2xl object-cover"
        controls={showControls}
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
        />
    </div>
        
  );
}