'use client'

import Link from 'next/link'
import { ArrowLeft, AlertCircle, Info } from 'lucide-react'

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-teal-50 dark:from-blue-950 dark:via-cyan-950 dark:to-teal-950">
      {/* Header */}
      <header className="border-b-2 border-blue-200 dark:border-blue-800 bg-white/90 dark:bg-cloud-900/90 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-bold">☁️</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Flying Cloud
                </h1>
                <p className="text-sm text-cloud-600 dark:text-cloud-400">
                  Free Rate Comparison & Planning Tool
                </p>
              </div>
            </Link>
            <Link
              href="/"
              className="flex items-center space-x-2 text-cloud-600 dark:text-cloud-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Search</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-cloud-900 dark:text-white mb-4">
            Disclaimer & Terms
          </h2>
          <p className="text-xl text-cloud-600 dark:text-cloud-400">
            Important information about using Flying Cloud
          </p>
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6 mb-8">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-6 h-6 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-yellow-900 dark:text-yellow-300 mb-2">
                Important Notice
              </h3>
              <p className="text-sm text-yellow-800 dark:text-yellow-400">
                Flying Cloud is a <strong>free comparison platform</strong>. We are <strong>NOT a delivery company</strong> and do not handle packages or shipments. 
                All shipping is handled by the carriers you choose. Rates shown are estimates and may vary.
              </p>
            </div>
          </div>
        </div>

        {/* Service Description */}
        <section className="bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-4">
              What Flying Cloud Provides
            </h3>
          <ul className="space-y-3 text-cloud-700 dark:text-cloud-300">
            <li className="flex items-start space-x-2">
              <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
              <span><strong>Rate Comparison:</strong> We gather and display shipping rates from multiple carriers for comparison purposes.</span>
            </li>
            <li className="flex items-start space-x-2">
              <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
              <span><strong>Planning Tool:</strong> We help you check prices and delivery times to plan your shipments.</span>
            </li>
            <li className="flex items-start space-x-2">
              <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
              <span><strong>Information Aggregation:</strong> We collect shipping information from various sources and present it in one place.</span>
            </li>
          </ul>
        </section>

        {/* What We Don't Do */}
        <section className="bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-4">
              What Flying Cloud Does NOT Do
            </h3>
          <ul className="space-y-3 text-cloud-700 dark:text-cloud-300">
            <li className="flex items-start space-x-2">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
              <span><strong>We do NOT handle packages:</strong> We are not a delivery company and do not ship anything.</span>
            </li>
            <li className="flex items-start space-x-2">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
              <span><strong>We do NOT guarantee rates:</strong> Rates shown are estimates based on available information and may vary.</span>
            </li>
            <li className="flex items-start space-x-2">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
              <span><strong>We do NOT process bookings:</strong> You book directly with your chosen carrier through their website.</span>
            </li>
            <li className="flex items-start space-x-2">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
              <span><strong>We do NOT handle customer service:</strong> For shipping issues, contact your chosen carrier directly.</span>
            </li>
          </ul>
        </section>

        {/* Rate Accuracy */}
        <section className="bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-4">
            Rate Accuracy & Limitations
          </h3>
          <div className="space-y-4 text-cloud-700 dark:text-cloud-300">
            <p>
              <strong>Rate Estimates:</strong> All rates displayed are estimates based on carrier rate sheets, public information, 
              and general shipping guidelines. Actual rates may vary based on:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Package dimensions (not just weight)</li>
              <li>Package value and insurance requirements</li>
              <li>Destination address specifics</li>
              <li>Customs and duties (not included in base rates)</li>
              <li>Carrier promotions or discounts</li>
              <li>Current market conditions</li>
            </ul>
            <p className="mt-4">
              <strong>Final Pricing:</strong> The carrier will confirm the final price when you book your shipment. 
              Always verify rates directly with the carrier before booking.
            </p>
          </div>
        </section>

        {/* User Responsibility */}
        <section className="bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-4">
            Your Responsibility
          </h3>
          <div className="space-y-3 text-cloud-700 dark:text-cloud-300">
            <p>
              When using Flying Cloud, you are responsible for:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Verifying rates and terms with your chosen carrier</li>
              <li>Ensuring your package complies with carrier and destination country regulations</li>
              <li>Providing accurate package information (weight, dimensions, value)</li>
              <li>Understanding customs requirements and duties for your destination</li>
              <li>Booking directly with your chosen carrier</li>
              <li>Resolving any shipping issues with the carrier</li>
            </ul>
          </div>
        </section>

        {/* No Warranty */}
        <section className="bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-4">
            No Warranty
          </h3>
            <p className="text-cloud-700 dark:text-cloud-300">
              Flying Cloud is provided "as is" without warranty of any kind. We do not guarantee:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4 mt-4 text-cloud-700 dark:text-cloud-300">
            <li>Accuracy of rates or delivery times</li>
            <li>Availability of services from carriers</li>
            <li>Completeness of information</li>
            <li>Uninterrupted service</li>
          </ul>
        </section>

        {/* Limitation of Liability */}
        <section className="bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-4">
            Limitation of Liability
          </h3>
            <p className="text-cloud-700 dark:text-cloud-300">
              Flying Cloud and its operators are not liable for:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4 mt-4 text-cloud-700 dark:text-cloud-300">
            <li>Any shipping delays, damages, or losses</li>
            <li>Rate discrepancies between estimates and actual charges</li>
            <li>Carrier service issues or disputes</li>
            <li>Customs delays or additional charges</li>
            <li>Any decisions made based on information provided</li>
          </ul>
          <p className="mt-4 text-cloud-700 dark:text-cloud-300">
            All shipping is handled by third-party carriers. Any issues with shipments should be resolved directly with the carrier.
          </p>
        </section>

        {/* Data & Privacy */}
        <section className="bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-4">
            Data & Privacy
          </h3>
            <p className="text-cloud-700 dark:text-cloud-300 mb-4">
              <strong>No Registration Required:</strong> Flying Cloud does not require user registration.
            We do not collect personal information unless you voluntarily provide it.
          </p>
          <p className="text-cloud-700 dark:text-cloud-300">
            <strong>Search Data:</strong> Search queries may be logged for service improvement purposes but are not linked to personal information.
          </p>
        </section>

        {/* Changes to Service */}
        <section className="bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-4">
            Changes to Service
          </h3>
            <p className="text-cloud-700 dark:text-cloud-300">
              Flying Cloud reserves the right to modify, suspend, or discontinue the service at any time without notice.
            We may update rates, carriers, or features as needed.
          </p>
        </section>

        {/* Contact */}
        <section className="bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-4">
            Questions or Concerns
          </h3>
          <p className="text-cloud-700 dark:text-cloud-300 mb-4">
            If you have questions about Flying Cloud, please visit our <Link href="/about" className="text-blue-600 dark:text-blue-400 hover:underline">About page</Link>.
          </p>
            <p className="text-cloud-700 dark:text-cloud-300">
              <strong>For shipping issues:</strong> Contact your chosen carrier directly. Flying Cloud does not handle shipping-related customer service.
            </p>
        </section>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
          >
            Back to Rate Comparison
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-cloud-200 dark:border-cloud-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-cloud-600 dark:text-cloud-400">
            <p className="font-semibold text-cloud-900 dark:text-white mb-2">
              Flying Cloud ☁️
            </p>
            <p className="text-sm mb-1">
              Free shipping rate comparison platform
            </p>
            <div className="flex items-center justify-center space-x-4 mt-4">
              <Link
                href="/about"
                className="text-xs text-cloud-500 dark:text-cloud-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                About
              </Link>
              <span className="text-cloud-400">•</span>
              <Link
                href="/disclaimer"
                className="text-xs text-cloud-500 dark:text-cloud-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
