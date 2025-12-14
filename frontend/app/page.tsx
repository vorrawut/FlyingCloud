'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, Package, Waves, Sparkles, TrendingDown, Clock } from 'lucide-react'
import CapybaraMascot from './components/CapybaraMascot'
import RateCard from './components/RateCard'
import ComparisonView from './components/ComparisonView'
import SeaBackground from './components/SeaBackground'
import FloatingElements from './components/FloatingElements'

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

export default function HomePage() {
  const [origin, setOrigin] = useState('Bangkok')
  const [destination, setDestination] = useState('')
  const [weight, setWeight] = useState('')
  const [loading, setLoading] = useState(false)
  const [rates, setRates] = useState<ShippingRate[]>([])
  const [error, setError] = useState('')

  const destinations = [
    'Singapore',
    'Malaysia',
    'China',
    'Japan',
    'Taiwan',
    'Hong Kong',
    'Indonesia',
  ]

  const origins = ['Bangkok', 'Chiang Mai', 'Phuket', 'Pattaya']

  const handleSearch = async () => {
    if (!origin || !destination || !weight) {
      setError('Please fill in all fields, captain! 🧭')
      return
    }

    const weightNum = parseFloat(weight)
    if (isNaN(weightNum) || weightNum <= 0) {
      setError('Weight must be a positive number! ⚖️')
      return
    }

    setLoading(true)
    setError('')
    setRates([])

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002'
      const response = await fetch(
        `${apiUrl}/api/shipping/rates?origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&weight=${weightNum}`
      )

      if (!response.ok) {
        throw new Error('Failed to fetch rates')
      }

      const data = await response.json()
      setRates(data.rates || [])
      
      if (data.rates && data.rates.length === 0) {
        setError('No rates found for this route. Try a different weight or destination! 🌊')
      }
    } catch (err) {
      setError('Oops! Couldn\'t connect to the server. Check your connection! 🚨')
      console.error(err)
      
      if (err instanceof TypeError && err.message.includes('fetch')) {
        setError('Cannot connect to the server. Make sure the backend is running! 🔌')
      }
    } finally {
      setLoading(false)
    }
  }

  // Find best price and fastest option
  const bestPrice = rates.length > 0 ? rates.reduce((best, current) => 
    current.priceTHB < best.priceTHB ? current : best
  ) : null

  const fastest = rates.length > 0 ? rates.reduce((fastest, current) => 
    current.estimatedDays < fastest.estimatedDays ? current : fastest
  ) : null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-teal-50 dark:from-blue-950 dark:via-cyan-950 dark:to-teal-950 relative overflow-hidden">
      <SeaBackground />
      <FloatingElements />

      {/* Header */}
      <header className="relative z-10 border-b-2 border-blue-200 dark:border-blue-800 bg-white/90 dark:bg-cloud-900/90 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity group">
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <span className="text-2xl">☁️</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-xs">
                  🧢
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                  Flying Cloud
                </h1>
                <p className="text-sm text-cloud-600 dark:text-cloud-400 flex items-center gap-1">
                  <Waves className="w-3 h-3" />
                  Captain Capybara's Shipping Guide
                </p>
              </div>
            </Link>
            <div className="hidden md:flex items-center space-x-4">
              <Link
                href="/about"
                className="text-sm text-cloud-600 dark:text-cloud-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
              >
                About
              </Link>
              <Link
                href="/disclaimer"
                className="text-sm text-cloud-600 dark:text-cloud-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
              >
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section with Capybara */}
        <div className="text-center mb-12 relative">
          <div className="flex flex-col items-center gap-6">
            <div className="relative">
              <CapybaraMascot />
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-white/90 dark:bg-cloud-800/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border-2 border-blue-300 dark:border-blue-700">
                  <p className="text-xs font-bold text-blue-600 dark:text-blue-400">
                    🧢 Captain Capybara
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-cloud-900 dark:text-white mb-4 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                Find the Best Shipping Rates! 🌊
              </h2>
              <p className="text-xl text-cloud-700 dark:text-cloud-300 mb-2">
                Compare rates from all carriers • Plan ahead • Send anywhere
              </p>
              <p className="text-sm text-cloud-500 dark:text-cloud-500 flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4" />
                Free comparison tool - We help you compare, you choose the carrier!
              </p>
            </div>
          </div>
        </div>

        {/* Search Form - Big and Beautiful */}
        <div className="bg-white/95 dark:bg-cloud-800/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-10 mb-8 border-2 border-blue-200 dark:border-blue-800">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {/* Origin */}
            <div className="md:col-span-1">
              <label className="block text-sm font-bold text-cloud-700 dark:text-cloud-300 mb-3 flex items-center gap-2">
                <span className="text-xl">📍</span>
                <span>From</span>
              </label>
              <select
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full px-5 py-4 border-2 border-blue-200 dark:border-blue-700 rounded-xl focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-700 focus:border-blue-500 dark:focus:border-blue-500 dark:bg-cloud-700 dark:text-white text-lg font-medium transition-all"
              >
                {origins.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Destination */}
            <div className="md:col-span-1">
              <label className="block text-sm font-bold text-cloud-700 dark:text-cloud-300 mb-3 flex items-center gap-2">
                <span className="text-xl">🎯</span>
                <span>To</span>
              </label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-5 py-4 border-2 border-blue-200 dark:border-blue-700 rounded-xl focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-700 focus:border-blue-500 dark:focus:border-blue-500 dark:bg-cloud-700 dark:text-white text-lg font-medium transition-all"
              >
                <option value="">Choose destination</option>
                {destinations.map((dest) => (
                  <option key={dest} value={dest}>
                    {dest}
                  </option>
                ))}
              </select>
            </div>

            {/* Weight */}
            <div className="md:col-span-1">
              <label className="block text-sm font-bold text-cloud-700 dark:text-cloud-300 mb-3 flex items-center gap-2">
                <span className="text-xl animate-bounce">⚖️</span>
                <span>Weight (kg)</span>
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="e.g., 2.5"
                step="0.1"
                min="0.1"
                className="w-full px-5 py-4 border-2 border-blue-200 dark:border-blue-700 rounded-xl focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-700 focus:border-blue-500 dark:focus:border-blue-500 dark:bg-cloud-700 dark:text-white text-lg font-bold transition-all hover:border-blue-400 dark:hover:border-blue-600"
              />
            </div>

            {/* Search Button */}
            <div className="md:col-span-1 flex items-end">
              <button
                onClick={handleSearch}
                disabled={loading}
                className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:via-cyan-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Searching...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    <span>Search Rates</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-300 dark:border-red-700 text-red-700 dark:text-red-400 px-6 py-4 rounded-2xl font-bold text-lg shadow-lg flex items-center gap-3">
              <span className="text-2xl">⚠️</span>
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Results Section */}
        {rates.length > 0 && (
          <div className="space-y-6">
            {/* Results Header - Cute and Clear */}
            <div className="bg-white/95 dark:bg-cloud-800/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 border-2 border-blue-300 dark:border-blue-700">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h3 className="text-4xl font-black text-cloud-900 dark:text-white mb-3 flex items-center gap-3">
                    <Package className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                    <span>Available Rates</span>
                    <span className="text-3xl animate-bounce">🎉</span>
                  </h3>
                  <p className="text-lg text-cloud-700 dark:text-cloud-300 font-semibold">
                    Found <span className="text-blue-600 dark:text-blue-400 font-black text-xl">{rates.length}</span> option{rates.length !== 1 ? 's' : ''} from <span className="font-bold">{origin}</span> to <span className="font-bold">{destination}</span>
                  </p>
                </div>
                {bestPrice && (
                  <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 text-white px-8 py-4 rounded-2xl shadow-2xl border-2 border-yellow-300 animate-pulse">
                    <p className="text-sm font-bold mb-1 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Best Price!
                    </p>
                    <p className="text-3xl font-black">฿{bestPrice.priceTHB.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Comparison View */}
            <ComparisonView rates={rates} />

            {/* Comparison Tips - Kawaii Style */}
            <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 dark:from-pink-900/20 dark:via-purple-900/20 dark:to-blue-900/20 rounded-3xl p-8 border-2 border-pink-200 dark:border-pink-800">
              <h4 className="text-2xl font-black text-cloud-900 dark:text-white mb-5 flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-pink-600 animate-spin" />
                <span>💡 Tips for Choosing</span>
              </h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-cloud-800 rounded-2xl p-5 border-2 border-yellow-300 dark:border-yellow-700 shadow-lg">
                  <div className="flex items-start gap-3">
                    <span className="text-4xl">💰</span>
                    <div>
                      <p className="font-black text-lg text-cloud-900 dark:text-white mb-1">Best Price</p>
                      <p className="text-cloud-600 dark:text-cloud-400 text-sm">Look for the yellow badge with sparkles! ✨</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white dark:bg-cloud-800 rounded-2xl p-5 border-2 border-blue-300 dark:border-blue-700 shadow-lg">
                  <div className="flex items-start gap-3">
                    <span className="text-4xl">⚡</span>
                    <div>
                      <p className="font-black text-lg text-cloud-900 dark:text-white mb-1">Fastest Delivery</p>
                      <p className="text-cloud-600 dark:text-cloud-400 text-sm">Blue badge = fastest option! 🚀</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white dark:bg-cloud-800 rounded-2xl p-5 border-2 border-purple-300 dark:border-purple-700 shadow-lg">
                  <div className="flex items-start gap-3">
                    <span className="text-4xl">🚢</span>
                    <div>
                      <p className="font-black text-lg text-cloud-900 dark:text-white mb-1">Delivery Type</p>
                      <p className="text-cloud-600 dark:text-cloud-400 text-sm">✈️ Express • 🚚 Standard • 🚢 Economy</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State - Kawaii */}
        {rates.length === 0 && !loading && !error && (
          <div className="text-center py-20 bg-white/95 dark:bg-cloud-800/95 backdrop-blur-md rounded-3xl shadow-2xl border-2 border-blue-300 dark:border-blue-700">
            <div className="mb-8">
              <div className="inline-block p-8 bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30 rounded-full animate-bounce">
                <Package className="w-24 h-24 mx-auto text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <h3 className="text-4xl font-black text-cloud-900 dark:text-white mb-4 flex items-center justify-center gap-3">
              <span>Ready to Ship?</span>
              <span className="text-5xl animate-bounce">🚢</span>
            </h3>
            <p className="text-xl text-cloud-700 dark:text-cloud-300 mb-3 font-semibold">
              Enter your shipping details above to compare rates
            </p>
            <p className="text-base text-cloud-600 dark:text-cloud-400 flex items-center justify-center gap-2">
              <span className="text-2xl">🧢</span>
              <span>Captain Capybara will help you find the best option!</span>
            </p>
            <div className="mt-8 flex items-center justify-center gap-4 text-sm text-cloud-500 dark:text-cloud-500">
              <div className="flex items-center gap-2">
                <span className="text-xl">✈️</span>
                <span>Express</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-2">
                <span className="text-xl">🚚</span>
                <span>Standard</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-2">
                <span className="text-xl">🚢</span>
                <span>Economy</span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t-2 border-blue-200 dark:border-blue-800 mt-16 bg-white/90 dark:bg-cloud-900/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-cloud-600 dark:text-cloud-400">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-3xl">☁️</span>
              <p className="font-bold text-xl text-cloud-900 dark:text-white">
                Flying Cloud
              </p>
            </div>
            <p className="text-sm mb-2 font-medium">
              Free shipping rate comparison platform
            </p>
            <p className="text-xs text-cloud-500 dark:text-cloud-500 mb-4">
              Compare rates • Plan ahead • Send to friends, customers, or anyone worldwide 🌊
            </p>
            <div className="flex items-center justify-center space-x-4 mt-4">
              <Link
                href="/about"
                className="text-xs text-cloud-500 dark:text-cloud-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
              >
                About
              </Link>
              <span className="text-cloud-400">•</span>
              <Link
                href="/disclaimer"
                className="text-xs text-cloud-500 dark:text-cloud-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
              >
                Disclaimer
              </Link>
              <span className="text-cloud-400">•</span>
              <p className="text-xs text-cloud-500 dark:text-cloud-500">
                We're not a delivery company - we help you compare and plan 🧢
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
