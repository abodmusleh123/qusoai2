import React from 'react'
import { pricingTables } from '@/app/components/props/featuresData'

function PricingTable() {
  return (
    <section className="py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {pricingTables.map((table, i) => (
          <div key={i} className="mb-12">
            <h2 className="text-3xl font-bold mb-6">{table.title}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-gray-200">
                
                <tbody>
                  {table.features.map((item, rowIndex) => (
                    <tr key={rowIndex} className={rowIndex % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="p-4 font-medium">{item.feature}</td>
                      {item.values.map((value, colIndex) => (
                        <td key={colIndex} className="p-4 text-center">
                          {value === "✓" ? (
                            <span className="text-green-600 text-xl font-bold">✓</span>
                          ) : value === "x" ? (
                            <span className="text-gray-400 text-xl">×</span>
                          ) : (
                            <span className="text-sm">{value}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default PricingTable
