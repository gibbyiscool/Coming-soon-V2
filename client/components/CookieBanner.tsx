import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Cookie, X, Check } from "lucide-react";

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      // Show banner after a short delay for better UX
      setTimeout(() => {
        setShowBanner(true);
        setTimeout(() => setIsVisible(true), 100);
      }, 2000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");

    // Load Google Analytics
    if (window.loadGoogleAnalytics) {
      window.loadGoogleAnalytics();
    }

    closeBanner();
  };

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "declined");
    closeBanner();
  };

  const closeBanner = () => {
    setIsVisible(false);
    setTimeout(() => setShowBanner(false), 300);
  };

  if (!showBanner) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 p-4 transition-all duration-300 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-md rounded-2xl p-4 md:p-6 border border-gray-200/60 dark:border-gray-600/50 shadow-2xl">
          <div className="flex items-start gap-4">
            {/* Cookie Icon */}
            <div className="bg-techbrew-orange/20 dark:bg-techbrew-orange/30 w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
              <Cookie className="w-5 h-5 text-techbrew-orange" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 font-poppins mb-2">
                We use cookies to improve your experience
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 font-inter mb-4">
                We use Google Analytics to understand how visitors interact with
                our site. This helps us improve TechBrew before we open. We only
                track page views and basic usage - no personal information.{" "}
                <Link
                  to="/privacy"
                  className="text-techbrew-teal hover:underline font-medium"
                >
                  Learn more in our Privacy Policy
                </Link>
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAccept}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-techbrew-purple text-white font-semibold rounded-xl hover:bg-techbrew-purple/90 transition-colors focus:outline-none focus:ring-2 focus:ring-techbrew-purple focus:ring-offset-2"
                >
                  <Check className="w-4 h-4" />
                  Accept Analytics
                </button>

                <button
                  onClick={handleDecline}
                  className="inline-flex items-center gap-2 px-4 py-2 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2"
                >
                  Decline
                </button>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={handleDecline}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 flex-shrink-0"
              aria-label="Close cookie banner"
            >
              <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Type declaration for global functions
declare global {
  interface Window {
    loadGoogleAnalytics?: () => void;
    GA_LOADED?: boolean;
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}
