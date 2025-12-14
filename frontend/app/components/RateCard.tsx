'use client'

import { Clock, DollarSign, TrendingDown, Sparkles } from 'lucide-react'
import DeliveryTypeIcon from './DeliveryTypeIcon'

interface RateCardProps {
  rate: {
    carrier: string
    serviceType: string
    priceTHB: number
    estimatedDays: number
    weightRange: {
      min: number
      max: number
    }
  }
  index: number
  isBestPrice?: boolean
  isFastest?: boolean
}

export default function RateCard({ rate, index, isBestPrice = false, isFastest = false }: RateCardProps) {
  const getCarrierColor = (carrier: string) => {
    const colors: Record<string, string> = {
      'DHL': 'from-red-500 to-red-600',
      'FedEx': 'from-purple-500 to-purple-600',
      'Thai Post': 'from-blue-500 to-blue-600',
      'UPS': 'from-yellow-500 to-yellow-600',
      'Kerry': 'from-green-500 to-green-600',
      'J&T': 'from-orange-500 to-orange-600',
    }
    return colors[carrier.split(' ')[0]] || 'from-cloud-500 to-cloud-600'
  }

  return (
    <div
      className={`
        relative bg-white dark:bg-cloud-800 rounded-3xl shadow-xl p-6
        border-2 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl
        ${isBestPrice ? 'border-yellow-400 dark:border-yellow-500 shadow-yellow-200 dark:shadow-yellow-900 ring-2 ring-yellow-300 dark:ring-yellow-700' : 'border-blue-200 dark:border-blue-800'}
        ${isFastest ? 'ring-2 ring-blue-300 dark:ring-blue-700' : ''}
        hover:border-blue-400 dark:hover:border-blue-600
      `}
    >
      {/* Badges - Kawaii Style */}
      <div className="absolute -top-3 -right-3 flex flex-col gap-2 z-10">
        {isBestPrice && (
          <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 text-white text-xs font-bold px-4 py-2 rounded-full shadow-2xl flex items-center gap-2 animate-pulse border-2 border-yellow-300">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>Best Price!</span>
          </div>
        )}
        {isFastest && (
          <div className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-400 text-white text-xs font-bold px-4 py-2 rounded-full shadow-2xl flex items-center gap-2 border-2 border-blue-300">
            <span className="text-base animate-bounce">⚡</span>
            <span>Fastest!</span>
          </div>
        )}
      </div>

      {/* Carrier Header - Cute Design */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-4">
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${getCarrierColor(rate.carrier)} flex items-center justify-center text-white font-bold text-xl shadow-xl border-2 border-white dark:border-cloud-700 transform hover:scale-110 transition-transform`}>
            {rate.carrier.charAt(0)}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-1">
              {rate.carrier}
            </h3>
            <div className="flex items-center gap-2 mt-2">
              <DeliveryTypeIcon serviceType={rate.serviceType} />
              <span className="text-base text-cloud-700 dark:text-cloud-300 font-semibold px-3 py-1 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                {rate.serviceType}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Price - HUGE and Bold - Super Clear */}
      <div className="mb-5 p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl border-2 border-blue-200 dark:border-blue-800">
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-black bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
            ฿{rate.priceTHB.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
          </span>
          <span className="text-cloud-600 dark:text-cloud-400 text-lg font-bold">THB</span>
        </div>
        {isBestPrice && (
          <p className="text-sm text-green-600 dark:text-green-400 mt-2 flex items-center gap-2 font-bold">
            <TrendingDown className="w-4 h-4" />
            <span>🎉 Lowest price available!</span>
          </p>
        )}
      </div>

      {/* Delivery Time - Clear and Cute */}
      <div className="flex items-center gap-3 mb-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border-2 border-purple-200 dark:border-purple-800">
        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
          <Clock className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-purple-600 dark:text-purple-400">
              {rate.estimatedDays}
            </span>
            <span className="text-base text-cloud-700 dark:text-cloud-300 font-bold ml-1">
              {rate.estimatedDays === 1 ? 'day' : 'days'}
            </span>
          </div>
          <p className="text-xs text-cloud-600 dark:text-cloud-500 font-medium mt-1">
            ⏱️ Estimated delivery time
          </p>
        </div>
      </div>

      {/* Weight Range - Cute */}
      <div className="text-sm text-cloud-600 dark:text-cloud-400 mb-5 pb-4 border-b-2 border-cloud-200 dark:border-cloud-700 flex items-center gap-2">
        <span className="text-lg">⚖️</span>
        <span className="font-semibold">Weight:</span>
        <span>{rate.weightRange.min}kg - {rate.weightRange.max}kg</span>
      </div>

      {/* Book Button - Big and Cute */}
      <a
        href={`https://www.${rate.carrier.toLowerCase().replace(/\s+/g, '')}.com`}
        target="_blank"
        rel="noopener noreferrer"
        className={`
          block w-full text-center py-4 px-6 rounded-2xl font-black text-white text-lg
          bg-gradient-to-r transition-all duration-200 transform hover:scale-105
          shadow-xl hover:shadow-2xl border-2 border-white/30
          ${getCarrierColor(rate.carrier)}
          hover:brightness-110
        `}
      >
        <span className="flex items-center justify-center gap-2">
          <span>🚀</span>
          <span>Book with {rate.carrier}</span>
          <span>→</span>
        </span>
      </a>
    </div>
  )
}
