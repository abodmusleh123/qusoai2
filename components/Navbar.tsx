import Link from 'next/link'
import React from 'react'

export default function Navbar() {
  return (
    <header className='flex justify-center items-center w-full '> 
        <nav className='w-[70%] bg-white px-10 m-8 rounded-2xl'>

            <div className='flex justify-between items-center py-6'>
                <h1 className='text-2xl'>
                     Logo 
                </h1> 

                <div className='flex gap-4 '>
                    <Link href='/Tools'>Tools</Link>
                    <Link href='/'>Blog</Link>
                    <Link href='/Affiliate'>Affiliate</Link>
                </div>

                <div className='flex items-center gap-4 '>
                    <Link href='/'> Login</Link>
                    <Link href='/' className='bg-black text-white px-4 py-2 rounded-2xl'>Get started</Link>
                </div>
            </div>
        </nav>
    </header>
  )
}
