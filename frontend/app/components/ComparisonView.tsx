'use client'

import { TrendingDown, Clock, Sparkles } from 'lucide-react'
import RateCard from './RateCard'

interface ShippingRate {
  carrier: string
  serviceType: string
  priceTHB: number
  estimatedDays: number
  weightRange: {
    min: number
    max: number
  }
}

interface ComparisonViewProps {
  rates: ShippingRate[]
}

export default function ComparisonView({ rates }: ComparisonViewProps) {
  if (rates.length === 0) return null

  const bestPrice = rates.reduce((best, current) => 
    current.priceTHB < best.priceTHB ? current : best
  )

  const fastest = rates.reduce((fastest, current) => 
    current.estimatedDays < fastest.estimatedDays ? current : fastest
  )

  const cheapest = rates.reduce((cheapest, current) => 
    current.priceTHB < cheapest.priceTHB ? current : cheapest
  )

  return (
    <div className="space-y-6">
      {/* Quick Comparison Summary */}
      <div className="bg-gradient-to-r from-blue-50 via-cyan-50 to-teal-50 dark:from-blue-900/20 dark:via-cyan-900/20 dark:to-teal-900/20 rounded-3xl p-6 border-2 border-blue-200 dark:border-blue-800">
        <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-4 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-blue-600" />
          Quick Comparison
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-cloud-800 rounded-xl p-4 border-2 border-yellow-300 dark:border-yellow-700 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-5 h-5 text-yellow-600" />
              <span className="font-bold text-cloud-900 dark:text-white">Cheapest</span>
            </div>
            <p className="text-2xl font-black text-yellow-600 dark:text-yellow-400">
              ฿{cheapest.priceTHB.toLocaleString('en-US', { minimumFractionDigits: 0 })}
            </p>
            <p className="text-sm text-cloud-600 dark:text-cloud-400 mt-1">
              {cheapest.carrier} • {cheapest.estimatedDays} days
            </p>
          </div>
          
          <div className="bg-white dark:bg-cloud-800 rounded-xl p-4 border-2 border-blue-300 dark:border-blue-700 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <span className="font-bold text-cloud-900 dark:text-white">Fastest</span>
            </div>
            <p className="text-2xl font-black text-blue-600 dark:text-blue-400">
              {fastest.estimatedDays} {fastest.estimatedDays === 1 ? 'day' : 'days'}
            </p>
            <p className="text-sm text-cloud-600 dark:text-cloud-400 mt-1">
              {fastest.carrier} • ฿{fastest.priceTHB.toLocaleString('en-US', { minimumFractionDigits: 0 })}
            </p>
          </div>
          
          <div className="bg-white dark:bg-cloud-800 rounded-xl p-4 border-2 border-green-300 dark:border-green-700 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">📦</span>
              <span className="font-bold text-cloud-900 dark:text-white">Options</span>
            </div>
            <p className="text-2xl font-black text-green-600 dark:text-green-400">
              {rates.length}
            </p>
            <p className="text-sm text-cloud-600 dark:text-cloud-400 mt-1">
              Total carriers available
            </p>
          </div>
        </div>
      </div>

      {/* Rate Cards Grid */}
      <div>
        <h3 className="text-3xl font-bold text-cloud-900 dark:text-white mb-6 flex items-center gap-3">
          <span className="text-4xl">📊</span>
          <span>All Available Rates</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rates.map((rate, index) => (
            <RateCard
              key={index}
              rate={rate}
              index={index}
              isBestPrice={rate === bestPrice}
              isFastest={rate === fastest}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
