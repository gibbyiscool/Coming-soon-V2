import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Home, Coffee, ArrowLeft } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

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
        <div
          className="absolute w-88 h-88 bg-techbrew-orange/20 dark:bg-techbrew-orange/15 rounded-full blur-3xl particle-slow-pulse particle-float-v top-3/4 right-0"
          style={{ animationDelay: "1.5s, 0.5s" }}
        ></div>
      </div>

      {/* Theme Toggle */}
      <ThemeToggle />

      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-white text-black px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-techbrew-teal"
      >
        Skip to main content
      </a>

      {/* 404 Content */}
      <div
        className="relative z-10 min-h-screen flex items-center justify-center px-4"
        id="main-content"
      >
        <div className="max-w-2xl mx-auto text-center">
          {/* Logo */}
          <div className="mb-8 flex justify-center animate-in fade-in slide-in-from-top-2 duration-500">
            <img
              src="https://bsslknboddfiqpqvvktj.supabase.co/storage/v1/object/sign/logo/Logo.webp?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yZjIwODY3NC01ODY2LTQ4ZWMtYjYwZi00ZjM4MDgzZGQyOWYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJsb2dvL0xvZ28ud2VicCIsImlhdCI6MTc1NTAzOTc0OSwiZXhwIjoxNzg2NTc1NzQ5fQ.Qi_JM9MyfdkMaZ2ejFbR7KudqKOkibiiTh65Cbl5Bag"
              alt="TechBrew logo"
              className="h-16 w-auto"
            />
          </div>

          {/* 404 Content Card */}
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-gray-200/60 dark:border-gray-600/50 shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
            {/* 404 Icon */}
            <div className="mb-6 flex justify-center">
              <div className="bg-techbrew-orange/20 dark:bg-techbrew-orange/40 w-16 h-16 rounded-xl flex items-center justify-center">
                <Coffee className="w-8 h-8 text-techbrew-orange" />
              </div>
            </div>

            {/* 404 Number */}
            <h1 className="text-6xl md:text-8xl font-extrabold text-gray-900 dark:text-gray-100 font-poppins mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              404
            </h1>

            {/* Main Message */}
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 font-poppins mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-450">
              Looks like this page went cold
            </h2>

            {/* Description */}
            <p className="text-gray-700 dark:text-gray-300 text-lg mb-8 font-inter animate-in fade-in slide-in-from-bottom-4 duration-700 delay-600">
              The page you're looking for doesn't exist. Maybe it's still
              brewing, or perhaps it spilled over. Let's get you back to
              something warm and familiar.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-750">
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-6 py-3 font-semibold text-white transition focus:outline-none focus:ring-2 focus:ring-techbrew-purple focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-60 transform hover:scale-105 rounded-xl"
                style={{ background: "#7A4AFF" }}
              >
                <span
                  className="absolute inset-0 rounded-xl"
                  style={{ boxShadow: "0 8px 24px rgba(122,74,255,0.35)" }}
                />
                <span className="relative flex items-center gap-2">
                  <Home className="w-4 h-4" />
                  Back to Home
                </span>
              </Link>

              <button
                onClick={() => window.history.back()}
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-techbrew-teal text-techbrew-teal dark:text-techbrew-teal font-inter font-semibold rounded-xl hover:bg-techbrew-teal hover:text-white dark:hover:text-white transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent"
              >
                <ArrowLeft className="w-4 h-4" />
                Go Back
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-8 pt-6 border-t border-gray-300/50 dark:border-gray-600/50 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-900">
              <p className="text-sm text-gray-600 dark:text-gray-400 font-inter">
                Attempted to access:{" "}
                <code className="bg-gray-200/50 dark:bg-gray-700/50 px-2 py-1 rounded text-xs font-mono">
                  {location.pathname}
                </code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
