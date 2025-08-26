import Link from 'next/link'
import React from 'react'

function Navbarr() {
  return (
    <nav className=' w-full flex justify-center   p-5'>
        <div className='w-[80%]'>
            <div className='flex items-center justify-between '>
                <div>
                    <h1 className='font-bold text-3xl '>qusol</h1>
                </div>
                
                <div className='grid-cols-6 gap-3 hidden md:grid'>
                <Link href="/Solutions/Real-Estate">Products</Link>
                <Link href="">Channels</Link>
                <Link href="">Solutions</Link>
                <Link href="">Tools</Link>
                <Link href="">Resources</Link>
                <Link href="/Pricing">pricing</Link>
                </div>

                <div>
                    <button className='border-1 p-1 w-15 rounded-lg'>login</button>
                    <button className='bg-black text-white p-1 w-20 border-1 rounded-lg '>Sign up</button>
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Navbarr