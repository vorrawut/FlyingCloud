'use client'

import Link from 'next/link'
import { ArrowLeft, Search, Compare, Clock, DollarSign, CheckCircle } from 'lucide-react'

export default function AboutPage() {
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
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-cloud-900 dark:text-white mb-4">
            About Flying Cloud
          </h2>
          <p className="text-xl text-cloud-600 dark:text-cloud-400">
            Your free tool for comparing shipping rates and planning shipments
          </p>
        </div>

        {/* What We Are */}
        <section className="bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-4">
            What We Are
          </h3>
          <p className="text-cloud-700 dark:text-cloud-300 mb-4">
            <strong>Flying Cloud</strong> is a <strong>free shipping rate comparison and planning platform</strong>. 
            We gather shipping information from multiple carriers and present it in one easy-to-use interface.
          </p>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mt-4">
            <p className="text-sm text-blue-800 dark:text-blue-300">
              <strong>Important:</strong> We are <strong>NOT a delivery company</strong>. We don't handle packages or ship anything. 
              We're a comparison tool that helps you find the best shipping option, then you book directly with your chosen carrier.
            </p>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-6">
            How It Works
          </h3>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Search className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-cloud-900 dark:text-white mb-2">
                  1. Enter Your Details
                </h4>
                <p className="text-cloud-600 dark:text-cloud-400">
                  Tell us where you're shipping from, where it's going, and the package weight.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Compare className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-cloud-900 dark:text-white mb-2">
                  2. Compare Rates
                </h4>
                <p className="text-cloud-600 dark:text-cloud-400">
                  See all available options from different carriers side-by-side with prices and delivery times.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-cloud-900 dark:text-white mb-2">
                  3. Plan Ahead
                </h4>
                <p className="text-cloud-600 dark:text-cloud-400">
                  Check prices and delivery times before you ship, so you can plan and budget accordingly.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-cloud-900 dark:text-white mb-2">
                  4. Choose & Book
                </h4>
                <p className="text-cloud-600 dark:text-cloud-400">
                  Click through to your chosen carrier's website to complete the booking. They handle everything from there.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Who We Help */}
        <section className="bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-4">
            Who We Help
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-cloud-50 dark:bg-cloud-700/50 rounded-lg">
              <h4 className="font-semibold text-cloud-900 dark:text-white mb-2">Individuals</h4>
              <ul className="text-sm text-cloud-600 dark:text-cloud-400 space-y-1">
                <li>• Sending gifts to friends abroad</li>
                <li>• Shipping personal items internationally</li>
                <li>• Comparing options before choosing</li>
              </ul>
            </div>
            <div className="p-4 bg-cloud-50 dark:bg-cloud-700/50 rounded-lg">
              <h4 className="font-semibold text-cloud-900 dark:text-white mb-2">Small Businesses</h4>
              <ul className="text-sm text-cloud-600 dark:text-cloud-400 space-y-1">
                <li>• Finding best rates for customer shipments</li>
                <li>• Planning shipping costs ahead</li>
                <li>• Comparing multiple carrier options</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Why Use Flying Cloud */}
        <section className="bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-4">
            Why Use Flying Cloud?
          </h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <DollarSign className="w-5 h-5 text-green-600 dark:text-green-400 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-cloud-900 dark:text-white">Completely Free</h4>
                <p className="text-sm text-cloud-600 dark:text-cloud-400">
                  No cost to compare rates. No registration required. No hidden fees.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Compare className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-cloud-900 dark:text-white">Save Time</h4>
                <p className="text-sm text-cloud-600 dark:text-cloud-400">
                  Compare all options in one place instead of visiting multiple carrier websites.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-cloud-900 dark:text-white">Make Informed Decisions</h4>
                <p className="text-sm text-cloud-600 dark:text-cloud-400">
                  See all your options side-by-side with clear pricing and delivery times.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-cloud-900 dark:text-white">Plan Ahead</h4>
                <p className="text-sm text-cloud-600 dark:text-cloud-400">
                  Check prices and delivery times before you ship, so you can plan and budget accordingly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white dark:bg-cloud-800 rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-cloud-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h3>
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-cloud-900 dark:text-white mb-2">
                Is Flying Cloud free?
              </h4>
              <p className="text-cloud-600 dark:text-cloud-400">
                Yes! Flying Cloud is completely free to use. No registration, no fees, no hidden costs.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-cloud-900 dark:text-white mb-2">
                Do you handle packages?
              </h4>
              <p className="text-cloud-600 dark:text-cloud-400">
                No. We are a comparison platform, not a delivery company. We help you compare rates and find the best option. 
                You book directly with your chosen carrier, and they handle the shipping.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-cloud-900 dark:text-white mb-2">
                How do I book a shipment?
              </h4>
              <p className="text-cloud-600 dark:text-cloud-400">
                After comparing rates, click the "Book with [Carrier]" button on any rate option. 
                This will take you to the carrier's website where you can complete your booking.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-cloud-900 dark:text-white mb-2">
                Are the rates accurate?
              </h4>
              <p className="text-cloud-600 dark:text-cloud-400">
                We gather rates from carrier rate sheets and public information. Rates are estimates and may vary. 
                Final pricing will be confirmed by the carrier when you book.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-cloud-900 dark:text-white mb-2">
                Which carriers do you compare?
              </h4>
              <p className="text-cloud-600 dark:text-cloud-400">
                We compare rates from major international carriers including DHL Express, FedEx, UPS, Thai Post EMS, 
                and regional carriers like Kerry Express and J&T Express.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
          >
            Start Comparing Rates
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
            <p className="text-xs text-cloud-500 dark:text-cloud-500">
              Compare rates • Plan ahead • Send to friends, customers, or anyone worldwide
            </p>
            <p className="text-xs text-cloud-500 dark:text-cloud-500 mt-2">
              We're not a delivery company - we help you compare and plan
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
