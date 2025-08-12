import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Code, Coffee, Users, Linkedin, Instagram, Twitter, ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Index() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      console.log("Email submitted:", email);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-techbrew-purple to-techbrew-teal dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      {/* Theme Toggle */}
      <ThemeToggle />
      
      {/* Skip to main content link for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-white text-black px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-techbrew-teal"
      >
        Skip to main content
      </a>

      {/* Hero Section with Logo */}
      <section className="relative pt-28 md:pt-36 pb-14 md:pb-20 px-4" aria-label="Hero section">
        {/* Animated particles background */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute w-96 h-96 bg-white/5 dark:bg-techbrew-purple/20 rounded-full blur-3xl animate-pulse -top-48 -left-48"></div>
          <div className="absolute w-64 h-64 bg-white/5 dark:bg-techbrew-teal/20 rounded-full blur-2xl animate-pulse delay-1000 top-1/3 right-0"></div>
          <div className="absolute w-80 h-80 bg-white/5 dark:bg-techbrew-orange/20 rounded-full blur-3xl animate-pulse delay-500 bottom-0 left-1/3"></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto" id="main-content">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, y: -8 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }} 
            className="mb-8 flex items-center gap-3"
          >
            <div 
              className="h-10 w-10 rounded-xl bg-white/90 dark:bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20"
              role="img"
              aria-label="TechBrew logo"
            >
              <span className="text-lg font-poppins font-bold text-gray-800 dark:text-white" aria-hidden="true">TB</span>
            </div>
            <span className="text-xl md:text-2xl font-poppins font-semibold tracking-wide text-white dark:text-gray-100">
              TechBrew
            </span>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-12 md:gap-10 items-center">
            {/* Left Side - Main Content */}
            <div className="md:col-span-7">
              <motion.h1 
                initial={{ opacity: 0, y: 8 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.6, delay: 0.05 }} 
                className="text-4xl md:text-6xl font-extrabold leading-tight text-white dark:text-gray-100 font-poppins"
              >
                Innovation Starts with a Sip
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 8 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.6, delay: 0.12 }} 
                className="mt-4 md:mt-6 text-white/90 dark:text-gray-200 text-lg md:text-xl max-w-2xl font-inter"
              >
                A collaborative space for IT pros, gamers, and digital creators to connect, code, and caffeinate.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 8 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.6, delay: 0.18 }} 
                className="mt-8"
              >
                {/* Email Signup Form with Glass Panel */}
                <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-3 md:p-4 border border-white/20 dark:border-gray-600/50">
                  <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-3" role="form" aria-label="Email newsletter signup">
                    <div className="flex-1">
                      <label htmlFor="email-input" className="sr-only">Email address for updates</label>
                      <input
                        id="email-input"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email for updates"
                        className="w-full rounded-xl bg-white/[0.06] dark:bg-gray-800/50 px-4 py-3 outline-none text-white dark:text-gray-100 placeholder-white/60 dark:placeholder-gray-400 border border-white/10 dark:border-gray-600/30 focus:border-white/30 dark:focus:border-techbrew-teal/50 transition-all duration-200"
                        aria-label="Email address"
                        aria-describedby="email-disclaimer"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={status === "sending" || status === "success"}
                      className="relative inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold text-white transition focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-60 transform hover:scale-105"
                      style={{ background: "#7A4AFF" }}
                    >
                      <span 
                        className="absolute inset-0 rounded-xl" 
                        style={{ boxShadow: "0 8px 24px rgba(122,74,255,0.35)" }} 
                      />
                      <span className="relative">
                        {status === "success" ? "You're on the list" : status === "sending" ? "Adding…" : "Keep Me Posted"}
                      </span>
                    </button>
                  </form>
                  <p id="email-disclaimer" className="mt-2 text-xs text-white/70 dark:text-gray-400">
                    By signing up, you agree to receive updates from TechBrew. We respect your privacy.
                  </p>
                </div>

                {/* Investor Access with Disclaimer */}
                <div className="mt-4">
                  <Link 
                    to="/investor"
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-3 font-medium font-inter transition-all duration-200 border-2 hover:bg-techbrew-orange hover:text-white transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-techbrew-orange focus:ring-offset-2 focus:ring-offset-transparent"
                    style={{ color: "#EFA735", borderColor: "#EFA735" }}
                  >
                    <span>Request Investor Access</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <p className="mt-2 text-xs text-white/75 dark:text-gray-400 max-w-xl font-inter">
                    TechBrew is a privately held startup. The information on this site is for general purposes only and is not an offer to sell or a solicitation to buy any securities. Investment opportunities are available only to qualified investors through our secure investor portal.
                  </p>
                </div>

                {status === "error" && (
                  <p className="mt-3 text-sm text-red-300 dark:text-red-400">
                    Please enter a valid email address.
                  </p>
                )}
              </motion.div>
            </div>

            {/* Right Side - Now Brewing Soon Card */}
            <div className="md:col-span-5">
              <motion.div 
                initial={{ opacity: 0, y: 12 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 dark:border-gray-600/50 hover:bg-white/15 dark:hover:bg-gray-700/40 transition-all duration-300">
                  <div className="flex items-center gap-3 text-white/90 dark:text-gray-200">
                    <div className="w-8 h-8 bg-techbrew-teal/20 dark:bg-techbrew-teal/40 rounded-lg flex items-center justify-center">
                      <Coffee className="h-6 w-6 text-techbrew-teal" />
                    </div>
                    <h3 className="text-lg font-semibold font-poppins">Now Brewing Soon</h3>
                  </div>
                  <p className="mt-3 text-white/80 dark:text-gray-300 font-inter">
                    Minimal fluff. Maximum signal. Clean design, powerful workstations, and events worth showing up for.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* What We're Brewing Section - More Compact */}
      <section className="py-12 md:py-16 px-4 bg-white/5 dark:bg-gray-900/50 backdrop-blur-sm" aria-label="Our services">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-white dark:text-gray-100 mb-12 text-center"
          >
            What We're Brewing
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8" role="list">
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 dark:border-gray-600/50 hover:bg-white/15 dark:hover:bg-gray-700/40 transition-all duration-300 transform hover:scale-105 focus-within:ring-2 focus-within:ring-techbrew-teal" 
              role="listitem"
            >
              <div className="bg-techbrew-orange/20 dark:bg-techbrew-orange/40 w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-6" aria-hidden="true">
                <Coffee className="w-7 h-7 md:w-8 md:h-8 text-techbrew-orange" />
              </div>
              <h3 className="text-lg md:text-xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
                Specialty Coffee & Snacks
              </h3>
              <p className="text-white/80 dark:text-gray-300 font-inter text-sm md:text-base">
                Fuel your day with craft coffee, protein shakes, and fresh bites.
              </p>
            </motion.div>
            
            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 dark:border-gray-600/50 hover:bg-white/15 dark:hover:bg-gray-700/40 transition-all duration-300 transform hover:scale-105 focus-within:ring-2 focus-within:ring-techbrew-teal" 
              role="listitem"
            >
              <div className="bg-techbrew-teal/20 dark:bg-techbrew-teal/40 w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-6" aria-hidden="true">
                <Code className="w-7 h-7 md:w-8 md:h-8 text-techbrew-teal" />
              </div>
              <h3 className="text-lg md:text-xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
                Collaborative Tech Workspace
              </h3>
              <p className="text-white/80 dark:text-gray-300 font-inter text-sm md:text-base">
                From gaming rigs to solder stations, we've got your creative workflow covered.
              </p>
            </motion.div>
            
            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 dark:border-gray-600/50 hover:bg-white/15 dark:hover:bg-gray-700/40 transition-all duration-300 transform hover:scale-105 focus-within:ring-2 focus-within:ring-techbrew-teal" 
              role="listitem"
            >
              <div className="bg-techbrew-purple/20 dark:bg-techbrew-purple/40 w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-6" aria-hidden="true">
                <Users className="w-7 h-7 md:w-8 md:h-8 text-techbrew-purple" />
              </div>
              <h3 className="text-lg md:text-xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
                Events & Community
              </h3>
              <p className="text-white/80 dark:text-gray-300 font-inter text-sm md:text-base">
                Coding nights, game tournaments, and networking meetups.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Join the Community Section - More Compact */}
      <section className="py-12 md:py-16 px-4" aria-label="Social media and community">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-white dark:text-gray-100 mb-6 md:mb-8"
          >
            Join the Community
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-white/90 dark:text-gray-200 font-inter mb-8 md:mb-12 max-w-2xl mx-auto"
          >
            Follow us for sneak peeks and behind-the-scenes updates as we build Nashville's tech café.
          </motion.p>
          
          {/* Social Media Icons */}
          <motion.nav 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            aria-label="Social media links"
          >
            <div className="flex justify-center gap-6 md:gap-8" role="list">
              <a 
                href="#"
                role="listitem"
                className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-md w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center border border-white/20 dark:border-gray-600/50 hover:bg-white/20 dark:hover:bg-gray-700/40 transition-all duration-200 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent"
                aria-label="Follow us on LinkedIn"
              >
                <Linkedin className="w-6 h-6 md:w-8 md:h-8 text-white dark:text-gray-200" />
              </a>
              <a 
                href="#"
                role="listitem" 
                className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-md w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center border border-white/20 dark:border-gray-600/50 hover:bg-white/20 dark:hover:bg-gray-700/40 transition-all duration-200 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-6 h-6 md:w-8 md:h-8 text-white dark:text-gray-200" />
              </a>
              <a 
                href="#"
                role="listitem"
                className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-md w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center border border-white/20 dark:border-gray-600/50 hover:bg-white/20 dark:hover:bg-gray-700/40 transition-all duration-200 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="w-6 h-6 md:w-8 md:h-8 text-white dark:text-gray-200" />
              </a>
            </div>
          </motion.nav>
        </div>
      </section>

      {/* Footer - More Compact */}
      <footer className="py-12 md:py-16 px-4 bg-black/20 dark:bg-gray-900/80 backdrop-blur-sm" role="contentinfo">
        <div className="max-w-6xl mx-auto">
          {/* Logo */}
          <div className="text-center mb-6 md:mb-8">
            <span className="text-xl md:text-2xl font-poppins font-bold text-white dark:text-gray-100">TechBrew</span>
          </div>
          
          {/* Quick Links */}
          <nav aria-label="Footer links">
            <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-8 md:mb-12">
              <Link to="/privacy" className="text-white/80 dark:text-gray-300 hover:text-white dark:hover:text-gray-100 font-inter transition-colors text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent rounded px-2 py-1">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-white/80 dark:text-gray-300 hover:text-white dark:hover:text-gray-100 font-inter transition-colors text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent rounded px-2 py-1">
                Terms of Service
              </Link>
              <Link to="/investor" className="text-white/80 dark:text-gray-300 hover:text-white dark:hover:text-gray-100 font-inter transition-colors text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent rounded px-2 py-1">
                Investor Portal
              </Link>
            </div>
          </nav>
          
          {/* Legal Disclaimer */}
          <div className="text-center text-xs md:text-sm text-white/70 dark:text-gray-400 font-inter max-w-4xl mx-auto leading-relaxed">
            <p>
              © 2024 TechBrew. All rights reserved. TechBrew is a privately held startup based in Nashville, Tennessee.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
