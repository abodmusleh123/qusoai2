'use client';
import React, { useState } from 'react'
 import Navcart from "@/app/components/props/Navcart";
 import { GoFileSymlinkFile } from "react-icons/go";
 import { PiUserCircleDuotone } from "react-icons/pi";
 import { LuVideotape } from "react-icons/lu";
 import { LuPenOff } from "react-icons/lu";
 import { RiShoppingBag3Fill } from "react-icons/ri";
 import { CiShoppingTag } from "react-icons/ci";
import Link from 'next/link';
function Movablebridge() {
    const items = [
        { icon: <GoFileSymlinkFile /> , label: "Al Clips", href: "/" },
        { icon: <PiUserCircleDuotone />, label: "Al Avatars", href: "/analytics" },
        { icon: <LuVideotape />, label: "Al Captions", href: "/ai-features" },
        { icon: <LuPenOff />, label: "Al Video Editor", href: "/community" },
        { icon: <RiShoppingBag3Fill />, label: "Social Manager", href: "/community" },
        { icon: <CiShoppingTag />, label: "Brand Kit", href: "/community" },
    ];

    // حالة العنصر النشط
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className='w-full flex justify-center'>
            <div className='w-[50%] '>
                <div>
                    <div className='flex items-center justify-center mt-10 gap-4'>
                        {items.map((item, index) => (
                            <div key={index} onClick={() => setActiveIndex(index)} className="cursor-pointer">
                                <Navcart
                                    icon={item.icon}
                                    label={item.label}
                                    href={item.href}
                                    isActive={index === activeIndex}
                                />
                            </div>
                        ))}
                    </div>
                </div>
                <div className='text-center mt-10 text-2xl'>
                    <h1>
                        Turn long videos into viral clips with
                        <Link href="" className=' text-blue-700 pl-2'>AI Clip Generator</Link>
                    </h1>
                </div>
                <div className='bg-[#F3E8FF] h-96 mt-10 rounded-lg flex items-center justify-center border-8 border-white shadow-xl/20'>
                    {/* يمكنك إضافة محتوى هنا */}
                </div>
            </div>
        </section>
    )
}

export default Movablebridge