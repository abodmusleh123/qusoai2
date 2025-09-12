
import React from 'react'
import { gridData } from '../constants/Data'
import { ToolsCart } from '../constants/Data'
import GridItem from '@/components/props/GridItem'
import Alltoolsforcreators from '@/components/tools/All-tools-for-creators'

function page() {
  return (
    <section className='flex justify-center w-full '>
        <div className='w-[70%]'>

            <div className='my-20'>
                <h1 className='flex justify-center text-7xl font-bold mb-5'>AI Tools for Content Creators</h1>
                <p className='flex justify-center'>Discover our suite of AI-powered tools for content creators</p>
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
<h1 className='flex justify-center text-4xl font-bold mb-5 mt-20'>All tools for creators</h1>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
  {ToolsCart.map((item, index) => (
    <Alltoolsforcreators
      key={index}
      title={item.title}
      description={item.description}
      link={item.link}
      
      
    />
  ))}
</div>


        </div>
    </section>
  )
}

export default page