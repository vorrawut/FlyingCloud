import Link from 'next/link'
import { Home, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cloud-50 dark:from-cloud-900 dark:via-cloud-800 dark:to-cloud-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 text-center">
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <Search className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        </div>
        
        <h1 className="text-4xl font-bold text-cloud-900 dark:text-white mb-2">
          404
        </h1>
        
        <h2 className="text-xl font-semibold text-cloud-700 dark:text-cloud-300 mb-4">
          Page Not Found
        </h2>
        
        <p className="text-cloud-600 dark:text-cloud-400 mb-6">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            <Home className="w-4 h-4 mr-2" />
            Go Home
          </Link>
          
          <Link
            href="/about"
            className="inline-flex items-center justify-center px-6 py-3 bg-cloud-100 dark:bg-cloud-700 text-cloud-900 dark:text-white rounded-lg font-semibold hover:bg-cloud-200 dark:hover:bg-cloud-600 transition-colors"
          >
            Learn More
          </Link>
        </div>
      </div>
    </div>
  )
}
