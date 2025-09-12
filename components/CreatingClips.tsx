import React from 'react'
import { gridData } from "../app/constants/Data"; 
import GridItem from "./props/GridItem";
function CreatingClips() {
  return (
    <section className='flex justify-center w-full'>
        <div className='w-[70%]'>

            <div>
                <h1 className='flex justify-center text-2xl mb-5'>
                    Creating Clips,<span className='text-black'>Made Simple.</span>
                </h1>

                <div>
                    <p>
                        <samp className='flex justify-center'> ClipGoat gives you a full set of tools to turn YouTube videos, Reddit threads, and AI-generated stories</samp>
                        <span className='flex justify-center'>into viral TikToks, Reels, and Shorts — fully customized and scheduled in minutes.</span>
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10 text-white">
  {gridData.map((item, index) => (
    <GridItem
      key={index}
      title={item.title}
      description={item.description}
      image={item.image}
      span={item.span}
    />
  ))}
</div>
            </div>

        </div>
    </section>
  )
}

export default CreatingClips