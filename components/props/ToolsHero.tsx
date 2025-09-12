import React from 'react'
import Button from './Buttton'
import Image from 'next/image'

type Maintitle = {
  title: string;
  description: string;
  image: string;
}
export default function ToolsHero({title, description, image}: Maintitle) {
  return (
    <section className='flex justify-center w-full'>
        <div className='w-[70%]'>

        <div className='grid grid-cols-1 md:grid-cols-2 '>

            <div className='flex flex-col justify-center '>
                <h1 className='text-6xl font-bold'>{title}</h1>
                <p className='py-3'>{description}</p>
                <Button title="Create your free Reddit story video now " href=''/>
            </div >
            
            <div className='flex justify-center object-cover'>
            <img src={image} alt="subway"
            className='object-cover rounded-2xl  w-[500px] h-[400px]'
            ></img>
            </div>

        </div>
        </div>
        

    </section>
  )
}
