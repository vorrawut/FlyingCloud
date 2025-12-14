'use client'

import { Plane, Truck, Ship, Package } from 'lucide-react'

interface DeliveryTypeIconProps {
  serviceType: string
  size?: number
}

export default function DeliveryTypeIcon({ serviceType, size = 28 }: DeliveryTypeIconProps) {
  const type = serviceType.toLowerCase()
  
  if (type.includes('express') || type.includes('fast')) {
    return (
      <div className="relative group">
        <div className="absolute inset-0 bg-blue-200 dark:bg-blue-800 rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity"></div>
        <div className="relative bg-gradient-to-br from-blue-400 to-blue-600 p-2 rounded-xl shadow-lg">
          <span className="text-2xl">✈️</span>
        </div>
        <div className="absolute -bottom-1 -right-1 bg-yellow-400 rounded-full w-4 h-4 flex items-center justify-center text-xs">
          ⚡
        </div>
      </div>
    )
  }
  
  if (type.includes('standard') || type.includes('regular')) {
    return (
      <div className="relative group">
        <div className="absolute inset-0 bg-green-200 dark:bg-green-800 rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity"></div>
        <div className="relative bg-gradient-to-br from-green-400 to-green-600 p-2 rounded-xl shadow-lg">
          <span className="text-2xl">🚚</span>
        </div>
        <div className="absolute -bottom-1 -right-1 bg-blue-400 rounded-full w-4 h-4 flex items-center justify-center text-xs">
          ⭐
        </div>
      </div>
    )
  }
  
  if (type.includes('economy') || type.includes('slow')) {
    return (
      <div className="relative group">
        <div className="absolute inset-0 bg-purple-200 dark:bg-purple-800 rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity"></div>
        <div className="relative bg-gradient-to-br from-purple-400 to-purple-600 p-2 rounded-xl shadow-lg">
          <span className="text-2xl">🚢</span>
        </div>
        <div className="absolute -bottom-1 -right-1 bg-pink-400 rounded-full w-4 h-4 flex items-center justify-center text-xs">
          💰
        </div>
      </div>
    )
  }
  
  return (
    <div className="relative">
      <Package className="w-6 h-6 text-cloud-500" size={size} />
    </div>
  )
}
