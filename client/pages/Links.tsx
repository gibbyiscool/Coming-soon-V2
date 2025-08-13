import { Link } from "react-router-dom";
import { useState } from "react";
import {
  ArrowLeft,
  Coffee,
  Linkedin,
  Instagram,
  Youtube,
  Mail,
  ExternalLink,
  MapPin,
  Calendar,
  X,
} from "lucide-react";

// TikTok Icon Component
const TikTok = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);
import { ThemeToggle } from "@/components/theme-toggle";
import { EmailSignupRequest, EmailSignupResponse } from "@shared/api";

export default function Links() {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    setMessage("");

    try {
      const requestBody: EmailSignupRequest = { email };
      const response = await fetch("/api/email-signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const data: EmailSignupResponse = await response.json();

      if (data.success) {
        setStatus("success");
        setMessage(data.message);
        setEmail(""); // Clear the form on success
      } else {
        setStatus("error");
        setMessage(data.error || "Failed to sign up. Please try again.");
        console.error("Email signup failed:", data.error);
      }
    } catch (error) {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
      console.error("Email signup error:", error);
    }
  };

  const linkItems = [
    {
      title: "Visit Our Website",
      description: "Learn about TechBrew & sign up for updates",
      href: "/",
      icon: Coffee,
      color: "from-techbrew-purple to-techbrew-teal",
      external: false,
      action: null,
    },
    {
      title: "Follow on LinkedIn",
      description: "Professional updates & networking",
      href: "https://www.linkedin.com/company/techbrewcafe",
      icon: Linkedin,
      color: "from-blue-600 to-blue-800",
      external: true,
      action: null,
    },
    {
      title: "Watch on YouTube",
      description: "Behind the scenes & tech tutorials",
      href: "https://www.youtube.com/channel/UCBCEy5sg1oRHwDWMXMyhyhg",
      icon: Youtube,
      color: "from-red-600 to-red-800",
      external: true,
      action: null,
    },
    {
      title: "Follow on Instagram",
      description: "Coffee pics & Nashville vibes",
      href: "https://www.instagram.com/techbrewlab",
      icon: Instagram,
      color: "from-purple-600 via-pink-600 to-orange-600",
      external: true,
      action: null,
    },
    {
      title: "Follow on TikTok",
      description: "Quick coffee tips & Nashville vibes",
      href: "https://www.tiktok.com/@techbrewlab",
      icon: TikTok,
      color: "from-black to-gray-800",
      external: true,
      action: null,
    },
    {
      title: "Join Our Newsletter",
      description: "Get launch updates & early access",
      href: "#",
      icon: Mail,
      color: "from-techbrew-teal to-techbrew-orange",
      external: false,
      action: () => setShowModal(true),
    },
  ];

  const handleLinkClick = (href: string, external: boolean) => {
    if (external) {
      // Add https:// if it's missing
      const url = href.startsWith("http") ? href : `https://${href}`;
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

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

      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-white text-black px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-techbrew-teal"
      >
        Skip to main content
      </a>

      <div
        className="relative z-10 max-w-md mx-auto px-4 py-16"
        id="main-content"
      >
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 mb-8 transition-colors focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent rounded px-2 py-1"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Profile Header */}
        <div className="text-center mb-12">
          {/* Logo */}
          <div className="mb-6 flex justify-center animate-in fade-in slide-in-from-top-2 duration-500">
            <img
              src="https://bsslknboddfiqpqvvktj.supabase.co/storage/v1/object/sign/logo/Logo.webp?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yZjIwODY3NC01ODY2LTQ4ZWMtYjYwZi00ZjM4MDgzZGQyOWYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJsb2dvL0xvZ28ud2VicCIsImlhdCI6MTc1NTAzOTc0OSwiZXhwIjoxNzg2NTc1NzQ5fQ.Qi_JM9MyfdkMaZ2ejFbR7KudqKOkibiiTh65Cbl5Bag"
              alt="TechBrew logo"
              className="h-16 w-auto"
            />
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-gray-100 font-poppins mb-3 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-75">
            @TechBrew
          </h1>

          <p className="text-gray-700 dark:text-gray-300 text-lg font-inter mb-2 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
            Nashville's Tech Café
          </p>

          <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-400 text-sm font-inter animate-in fade-in slide-in-from-bottom-4 duration-700 delay-225">
            <MapPin className="w-4 h-4" />
            <span>Innovation District, Nashville</span>
          </div>

          <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-400 text-sm font-inter mt-1 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <Calendar className="w-4 h-4" />
            <span>Opening Soon</span>
          </div>

          <p className="text-gray-600 dark:text-gray-400 text-sm font-inter mt-4 max-w-sm mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-375">
            Where innovation meets caffeine. A collaborative space for IT pros,
            gamers, and digital creators.
          </p>
        </div>

        {/* Links */}
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-450">
          {linkItems.map((item, index) => {
            const Icon = item.icon;

            if (item.action) {
              // Handle special actions like modal opening
              return (
                <button
                  key={index}
                  onClick={item.action}
                  className={`w-full group relative bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-4 border border-gray-200/60 dark:border-gray-600/50 hover:bg-white/90 dark:hover:bg-gray-700/40 transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}
                  ></div>

                  <div className="relative flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    <div className="flex-1 text-left">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 font-poppins text-base">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 font-inter">
                        {item.description}
                      </p>
                    </div>

                    <div className="w-5 h-5 flex-shrink-0"></div>
                  </div>
                </button>
              );
            } else if (item.external) {
              return (
                <button
                  key={index}
                  onClick={() => handleLinkClick(item.href, item.external)}
                  className={`w-full group relative bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-4 border border-gray-200/60 dark:border-gray-600/50 hover:bg-white/90 dark:hover:bg-gray-700/40 transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}
                  ></div>

                  <div className="relative flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    <div className="flex-1 text-left">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 font-poppins text-base">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 font-inter">
                        {item.description}
                      </p>
                    </div>

                    <ExternalLink className="w-5 h-5 text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors flex-shrink-0" />
                  </div>
                </button>
              );
            } else {
              return (
                <Link
                  key={index}
                  to={item.href}
                  className={`w-full group relative block bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-4 border border-gray-200/60 dark:border-gray-600/50 hover:bg-white/90 dark:hover:bg-gray-700/40 transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}
                  ></div>

                  <div className="relative flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    <div className="flex-1 text-left">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 font-poppins text-base">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 font-inter">
                        {item.description}
                      </p>
                    </div>

                    <div className="w-5 h-5 flex-shrink-0"></div>
                  </div>
                </Link>
              );
            }
          })}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-gray-300/50 dark:border-gray-600/50 animate-in fade-in duration-700 delay-600">
          <p className="text-xs text-gray-500 dark:text-gray-400 font-inter">
            © 2025 TechBrew. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-inter mt-1">
            Nashville's future tech café ☕
          </p>
        </div>
      </div>

      {/* Email Signup Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-gray-200/60 dark:border-gray-600/50 shadow-2xl max-w-md w-full mx-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
            {/* Close Button */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 font-poppins">
                Join Our Newsletter
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-techbrew-teal"
              >
                <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              </button>
            </div>

            <p className="text-gray-700 dark:text-gray-300 font-inter mb-6">
              Get the latest updates on our opening, early access to events, and
              exclusive content for Nashville's tech community.
            </p>

            {/* Email Form */}
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div>
                <label htmlFor="modal-email-input" className="sr-only">
                  Email address for updates
                </label>
                <input
                  id="modal-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full rounded-xl bg-white/90 dark:bg-gray-800/50 px-4 py-3 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 border border-gray-300/50 dark:border-gray-600/30 focus:border-techbrew-teal/70 dark:focus:border-techbrew-teal/50 transition-all duration-200 shadow-sm"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending" || status === "success"}
                className="w-full relative inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold text-white transition focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-60 transform hover:scale-105"
                style={{ background: "#7A4AFF" }}
              >
                <span
                  className="absolute inset-0 rounded-xl"
                  style={{ boxShadow: "0 8px 24px rgba(122,74,255,0.35)" }}
                />
                <span className="relative">
                  {status === "success"
                    ? "You're on the list!"
                    : status === "sending"
                      ? "Adding…"
                      : "Subscribe to Updates"}
                </span>
              </button>

              {(status === "error" || status === "success") && message && (
                <p
                  className={`text-sm text-center ${
                    status === "error"
                      ? "text-red-600 dark:text-red-400"
                      : "text-green-600 dark:text-green-400"
                  }`}
                >
                  {message}
                </p>
              )}
            </form>

            <p className="text-xs text-gray-600 dark:text-gray-400 text-center mt-4">
              By signing up, you agree to receive updates from TechBrew. We
              respect your privacy.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
