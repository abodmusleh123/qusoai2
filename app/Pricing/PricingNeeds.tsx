import React from 'react'
import Button from '../../components/props/Button'
import PricingTable from '../../components/props/PricingTable'

function PricingNeeds() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-12">
          Pricing that adapts to your needs
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6  border-b py-8 text-center">
          <div className="flex items-center justify-center border-r md:border-r border-gray-300">
            <p className="text-xl font-medium">Compare Our Plans</p>
          </div>

          <div className="space-y-4">
            <p className="text-lg font-semibold">Lite</p>
            <Button title="Sign up >" />
          </div>

          <div className="space-y-4">
            <p className="text-lg font-semibold">Essential</p>
            <Button title="Sign up >" />
          </div>

          <div className="space-y-4">
            <p className="text-lg font-semibold">Growth</p>
            <Button title="Sign up >" />
          </div>
        </div>
        <PricingTable/>
      </div>
    </section>
  )
}

export default PricingNeeds
