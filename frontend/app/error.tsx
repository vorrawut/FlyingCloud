'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertCircle, Home } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Error:', error)
  }, [error])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cloud-50 dark:from-cloud-900 dark:via-cloud-800 dark:to-cloud-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 text-center">
        <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
        </div>
        
        <h1 className="text-2xl font-bold text-cloud-900 dark:text-white mb-2">
          Something went wrong!
        </h1>
        
        <p className="text-cloud-600 dark:text-cloud-400 mb-6">
          We encountered an error while processing your request. Please try again.
        </p>

        {error.message && (
          <div className="bg-cloud-50 dark:bg-cloud-700/50 rounded-lg p-4 mb-6">
            <p className="text-sm text-cloud-600 dark:text-cloud-400 font-mono">
              {error.message}
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
          
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-cloud-100 dark:bg-cloud-700 text-cloud-900 dark:text-white rounded-lg font-semibold hover:bg-cloud-200 dark:hover:bg-cloud-600 transition-colors"
          >
            <Home className="w-4 h-4 mr-2" />
            Go Home
          </Link>
        </div>
      </div>
    </div>
  )
}
