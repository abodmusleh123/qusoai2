import Link from 'next/link'
import React from 'react'
import { SlArrowRight } from "react-icons/sl";

type ToolsCart = {
    title: string;
    description: string;
    link: string;
}
function Alltoolsforcreators({ title, description, link }: ToolsCart ) {
  return (
    <section>
        <div className='my-5    '>

            <div className='hover:shadow-2xl transition duration-300 rounded-2xl drop-shadow-md bg-white p-10 h-[300px] w-[400px]'>
                <h1 className='text-2xl font-bold mb-5'>{title}</h1>
                <p className=''>{description}</p>
                    <Link href={link} className='flex items-center gap-2 mt-2 text-[#0D47A1]'>Learn more <SlArrowRight /></Link>
            </div>
    
        </div>
    </section>
  )
}

export default Alltoolsforcreators