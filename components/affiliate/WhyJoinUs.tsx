import React from 'react'
import Cart from '@/components/affiliate/cart'

export default function WhyJoinUs() {
    const features = [
    {
      icon: "💰",
      title: "Generous Commission",
      description: "Earn 20% of revenue from your referrals for a full 12 months.",
    },
    {
      icon: "📊",
      title: "Real-time Dashboard",
      description: "Track your referrals, clicks, and earnings with our easy-to-use dashboard.",
    },
    {
      icon: "🤝",
      title: "Dedicated Support",
      description: "Get help whenever you need it through our Discord community.",
    },
  ];
  return (
    <section className='flex justify-center w-full items-center  '>
        <div className='w-[70%] pt-30 pb-20'>
            <h1 className='text-4xl flex justify-center'>Why Join Us</h1>
            <p className='text-xl flex justify-center py-5'>Simple tracking and plenty of support to help you succeed</p>
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {features.map((feature, i) => (
          <Cart
            key={i}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
        </div>
    </section>
  )
}
