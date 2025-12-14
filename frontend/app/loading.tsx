export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cloud-50 dark:from-cloud-900 dark:via-cloud-800 dark:to-cloud-900 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-cloud-600 dark:text-cloud-400">Loading...</p>
      </div>
    </div>
  )
}
