import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Shield,
  Eye,
  Coffee,
  Database,
  Lock,
  UserX,
  AlertCircle,
  Cookie,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen min-h-[100dvh] w-full bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800/90 dark:to-gray-800 transition-colors duration-300 relative overflow-hidden">
      {/* Global Animated particles background */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute w-96 h-96 bg-techbrew-purple/25 dark:bg-techbrew-purple/20 rounded-full blur-3xl particle-slow-pulse particle-float-h -top-48 -left-48"
          style={{ animationDelay: "0s, 1s" }}
        ></div>
        <div
          className="absolute w-64 h-64 bg-techbrew-teal/25 dark:bg-techbrew-teal/20 rounded-full blur-2xl particle-slow-pulse particle-float-v top-1/3 right-0"
          style={{ animationDelay: "1s, 2s" }}
        ></div>
        <div
          className="absolute w-80 h-80 bg-techbrew-orange/25 dark:bg-techbrew-orange/20 rounded-full blur-3xl particle-slow-pulse particle-float-d bottom-0 left-1/3"
          style={{ animationDelay: "0.5s, 1.5s" }}
        ></div>
        <div
          className="absolute w-72 h-72 bg-techbrew-purple/20 dark:bg-techbrew-purple/15 rounded-full blur-2xl particle-slow-pulse particle-float-c top-2/3 left-0"
          style={{ animationDelay: "2s, 3s" }}
        ></div>
        <div
          className="absolute w-60 h-60 bg-techbrew-teal/20 dark:bg-techbrew-teal/15 rounded-full blur-3xl particle-slow-pulse particle-float-h bottom-1/4 right-1/4"
          style={{ animationDelay: "3s, 4s" }}
        ></div>
      </div>

      {/* Theme Toggle */}
      <ThemeToggle />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-16">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 mb-8 transition-colors focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent rounded px-2 py-1"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Shield className="h-8 w-8 text-techbrew-purple" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 font-poppins">
              Privacy Policy
            </h1>
            <div className="bg-green-500/20 text-green-700 dark:text-green-400 border border-green-500/30 px-3 py-1 rounded-full text-sm font-semibold">
              Actually Private
            </div>
          </div>
          <p className="text-lg text-gray-700 dark:text-gray-200 max-w-2xl mx-auto font-inter">
            What we do with your data, why we do it, and why we're not as evil
            as that other tech company you're thinking of.
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-inter mt-2">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* How We're Different From Big Tech */}
        <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50 mb-8 bg-gradient-to-br from-red-600/10 to-red-800/10">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-3 mb-2">
              <AlertCircle className="w-6 h-6 text-red-500" />
              <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100">
                Unlike Those Other Guys...
              </h2>
              <AlertCircle className="w-6 h-6 text-red-500" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-red-600 dark:text-red-400 text-center mb-4">
                🏢 What Big Tech Does
              </h3>
              <div className="space-y-3">
                <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    📊 Collects everything about you, your friends, your dog
                  </p>
                </div>
                <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    💰 Sells your data to the highest bidder
                  </p>
                </div>
                <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    🕵️ Tracks you across every website you visit
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-green-600 dark:text-green-400 text-center mb-4">
                ☕ What TechBrew Does
              </h3>
              <div className="space-y-3">
                <div className="bg-green-500/10 border border-green-500/20 p-3 rounded-lg">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    📝 Only collects what we need to serve great coffee
                  </p>
                </div>
                <div className="bg-green-500/10 border border-green-500/20 p-3 rounded-lg">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    🚫 Never sells your data (seriously, never)
                  </p>
                </div>
                <div className="bg-green-500/10 border border-green-500/20 p-3 rounded-lg">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    🏠 Keeps tracking to our own coffee shop only
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <div className="bg-techbrew-orange/10 border border-techbrew-orange/30 p-4 rounded-xl">
              <p className="text-gray-900 dark:text-gray-100 font-medium">
                🎯 <strong>The Bottom Line:</strong> We're in the coffee
                business, not the surveillance business. Your data helps us make
                better lattes, not ad targeting algorithms.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Facts */}
        <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Eye className="w-5 h-5 text-techbrew-teal" />
            <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100">
              The No-BS Summary
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <Lock className="w-8 h-8 mx-auto mb-2 text-techbrew-purple" />
              <h3 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">
                We Don't Sell Your Data
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Unlike the tech giants, we're not in the surveillance capitalism
                business.
              </p>
            </div>
            <div className="text-center">
              <Database className="w-8 h-8 mx-auto mb-2 text-techbrew-teal" />
              <h3 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">
                Minimal Data Collection
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                We actively try to collect and store as little as possible. Less
                is more.
              </p>
            </div>
            <div className="text-center">
              <UserX className="w-8 h-8 mx-auto mb-2 text-techbrew-orange" />
              <h3 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">
                Easy Deletion
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                We're genuinely happy to delete your data because we actually
                care.
              </p>
            </div>
            <div className="text-center">
              <Shield className="w-8 h-8 mx-auto mb-2 text-techbrew-purple" />
              <h3 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">
                Local + Secure
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Your data goes to secure data centers only with proper
                encryption.
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* What We Collect */}
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50">
            <div className="flex items-center gap-2 mb-6">
              <Database className="w-5 h-5 text-techbrew-orange" />
              <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100">
                What Data We Collect (And We're Not Creeps About It)
              </h2>
            </div>

            <div className="space-y-6 text-gray-700 dark:text-gray-300">
              <p className="font-inter">
                Look, we get it. Everyone's collecting your data these days. The
                difference? We only collect what we actually need for our coming
                soon page and future coffee shop experience.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-50/50 dark:bg-gray-700/30 p-4 rounded-xl">
                  <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                    📧 Email Information:
                  </h4>
                  <ul className="space-y-1 text-sm">
                    <li>
                      • <strong>Email Address:</strong> For launch updates and
                      notifications
                    </li>
                    <li>
                      • <strong>Subscription Status:</strong> To remember if
                      you're signed up
                    </li>
                    <li>
                      • <strong>Signup Date:</strong> To track our growth
                      (anonymized)
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-50/50 dark:bg-gray-700/30 p-4 rounded-xl">
                  <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                    📱 Basic Usage Data:
                  </h4>
                  <ul className="space-y-1 text-sm">
                    <li>
                      • <strong>Page Views:</strong> Which pages you visit on
                      our site
                    </li>
                    <li>
                      • <strong>Session Duration:</strong> How long you stay
                    </li>
                    <li>
                      • <strong>Device Type:</strong> Mobile, desktop, or tablet
                    </li>
                    <li>
                      • <strong>IP Address:</strong> For security (anonymized
                      after 30 days)
                    </li>
                  </ul>
                </div>

                <div className="bg-blue-50/50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-200/50 dark:border-blue-800/50">
                  <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                    📊 Google Analytics (With Your Consent):
                  </h4>
                  <ul className="space-y-1 text-sm">
                    <li>
                      • <strong>Page Views & Bounce Rate:</strong> How people
                      use our site
                    </li>
                    <li>
                      • <strong>General Location:</strong> City/region level
                      only (no precise location)
                    </li>
                    <li>
                      • <strong>Device & Browser Info:</strong> To optimize site
                      performance
                    </li>
                    <li>
                      • <strong>Anonymized Data:</strong> IP addresses are
                      masked for privacy
                    </li>
                  </ul>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                    <strong>Note:</strong> We only use Google Analytics if you
                    explicitly consent via our cookie banner. You can decline
                    and still use our site fully.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Cookies Section */}
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50">
            <div className="flex items-center gap-2 mb-6">
              <Cookie className="w-5 h-5 text-techbrew-orange" />
              <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100">
                Cookies & Tracking (Your Choice)
              </h2>
            </div>

            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p className="font-inter">
                We use cookies and similar technologies to improve your
                experience. Here's what we use and why:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-green-600 dark:text-green-400">
                    Essential Cookies (Required):
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li>
                      • <strong>Theme Preference:</strong> Remember if you
                      prefer dark mode
                    </li>
                    <li>
                      • <strong>Cookie Consent:</strong> Remember your analytics
                      choice
                    </li>
                    <li>
                      • <strong>Site Functionality:</strong> Keep the site
                      working properly
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium text-blue-600 dark:text-blue-400">
                    Analytics Cookies (Optional):
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li>
                      • <strong>Google Analytics:</strong> Page views and bounce
                      rates
                    </li>
                    <li>
                      • <strong>Performance Data:</strong> Site speed and usage
                      patterns
                    </li>
                    <li>
                      • <strong>Anonymous Only:</strong> No personal
                      identification
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-techbrew-teal/10 border border-techbrew-teal/30 p-4 rounded-xl">
                <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                  🍪 Your Cookie Choices:
                </h4>
                <div className="space-y-2 text-sm">
                  <p>
                    • <strong>Essential cookies:</strong> Always active
                    (required for site function)
                  </p>
                  <p>
                    • <strong>Analytics cookies:</strong> Only with your
                    explicit consent
                  </p>
                  <p>
                    • <strong>Change anytime:</strong> Clear browser data to
                    reset your choices
                  </p>
                  <p>
                    • <strong>No penalties:</strong> Declining analytics won't
                    affect your experience
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* How We Use Your Data */}
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50">
            <div className="flex items-center gap-2 mb-6">
              <Coffee className="w-5 h-5 text-techbrew-teal" />
              <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100">
                How We Use Your Data (Spoiler: Not For Evil)
              </h2>
            </div>

            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p className="font-inter">
                We use your data for exactly what you'd expect from a coming
                soon coffee shop:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-green-600 dark:text-green-400">
                    The Good Stuff:
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Send you launch updates and opening announcements</li>
                    <li>• Notify you about early access events</li>
                    <li>• Remember your preferences for next time</li>
                    <li>• Improve our website based on usage patterns</li>
                    <li>• Provide customer support when needed</li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium text-red-600 dark:text-red-400">
                    What We DON'T Do:
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Sell your data to advertisers</li>
                    <li>• Track you across the internet</li>
                    <li>• Share data with third parties</li>
                    <li>• Use your data for targeted advertising</li>
                    <li>• Create detailed behavioral profiles</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Your Rights */}
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50">
            <div className="flex items-center gap-2 mb-6">
              <UserX className="w-5 h-5 text-techbrew-purple" />
              <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100">
                Your Rights (You Have More Power Than You Think)
              </h2>
            </div>

            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p className="font-inter">
                Under privacy laws (GDPR, CCPA, etc.), you have rights. Here's
                what you can do:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-green-600 dark:text-green-400">
                    Access & Control:
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li>
                      • <strong>See Your Data:</strong> Download everything we
                      have about you
                    </li>
                    <li>
                      • <strong>Correct Mistakes:</strong> Update incorrect
                      information
                    </li>
                    <li>
                      • <strong>Delete Everything:</strong> Right to be
                      forgotten
                    </li>
                    <li>
                      • <strong>Data Portability:</strong> Take your data
                      elsewhere
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium text-blue-600 dark:text-blue-400">
                    Communication:
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li>
                      • <strong>Unsubscribe:</strong> Easy one-click unsubscribe
                    </li>
                    <li>
                      • <strong>Withdraw Consent:</strong> Change your mind
                      anytime
                    </li>
                    <li>
                      • <strong>Object to Processing:</strong> Say no to certain
                      uses
                    </li>
                    <li>
                      • <strong>File Complaints:</strong> Contact authorities if
                      needed
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-techbrew-teal/10 border border-techbrew-teal/30 p-4 rounded-xl">
                <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                  🚀 How to Exercise Your Rights:
                </h4>
                <div className="space-y-2 text-sm">
                  <p>
                    • Email us at{" "}
                    <span className="text-techbrew-teal font-semibold">
                      privacy@techbrewlab.com
                    </span>
                  </p>
                  <p>• Response time: Within 30 days (usually much faster)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50 bg-gradient-to-r from-techbrew-orange/10 to-techbrew-teal/10">
            <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100 text-center mb-6">
              Questions? Concerns? Existential Dread?
            </h2>

            <div className="text-center space-y-6">
              <p className="text-gray-700 dark:text-gray-300 font-inter">
                If you made it this far, you deserve a coffee on us. If you have
                privacy questions, we're here to help:
              </p>

              <div className="bg-gray-50/50 dark:bg-gray-700/30 p-4 rounded-xl">
                <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                  📧 Email Us
                </h4>
                <p className="text-techbrew-teal font-semibold">
                  privacy@techbrewlab.com
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  Response: 24-48 hours
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                  All privacy requests handled by actual humans, not bots.
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Response time: Faster than your average bureaucracy, slower
                  than your coffee cravings.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-gray-300/50 dark:border-gray-600/50">
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 font-inter">
              This policy was last updated on {new Date().toLocaleDateString()}.
              Changes will be announced via email, not interpretive dance.
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Effective Date: {new Date().toLocaleDateString()} | Version 1.0
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="inline-flex items-center justify-center px-6 py-3 font-semibold text-white transition focus:outline-none focus:ring-2 focus:ring-techbrew-purple focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-60 transform hover:scale-105 rounded-xl"
                style={{ background: "#7A4AFF" }}
              >
                <span
                  className="absolute inset-0 rounded-xl"
                  style={{ boxShadow: "0 8px 24px rgba(122,74,255,0.35)" }}
                />
                <span className="relative">I'm Satisfied (Privacy-wise)</span>
              </Link>
              <Link
                to="/terms"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-techbrew-teal text-techbrew-teal dark:text-techbrew-teal font-inter font-semibold rounded-xl hover:bg-techbrew-teal hover:text-white dark:hover:text-white transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent"
              >
                Read the Terms Too
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
