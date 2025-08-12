import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Code, Coffee, Users, Linkedin, Instagram, Twitter } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Index() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the email to your backend
    console.log("Email submitted:", email);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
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

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20" aria-label="Hero section">
        {/* Animated particles background */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute w-96 h-96 bg-white/5 dark:bg-techbrew-purple/20 rounded-full blur-3xl animate-pulse -top-48 -left-48"></div>
          <div className="absolute w-64 h-64 bg-white/5 dark:bg-techbrew-teal/20 rounded-full blur-2xl animate-pulse delay-1000 top-1/3 right-0"></div>
          <div className="absolute w-80 h-80 bg-white/5 dark:bg-techbrew-orange/20 rounded-full blur-3xl animate-pulse delay-500 bottom-0 left-1/3"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto" id="main-content">
          {/* Logo Area - More prominent */}
          <div className="mb-16">
            <div
              className="w-20 h-20 mx-auto mb-6 bg-white/10 dark:bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 dark:border-white/30 flex items-center justify-center"
              role="img"
              aria-label="TechBrew logo"
            >
              <span className="text-2xl font-poppins font-bold text-white" aria-hidden="true">TB</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-poppins font-bold text-white dark:text-gray-100">
              TechBrew
            </h1>
          </div>
          
          {/* Main Headline */}
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-poppins font-bold text-white dark:text-gray-100 mb-6 leading-tight">
            Innovation Starts with a Sip
          </h2>
          
          {/* Subheadline */}
          <p className="text-lg md:text-xl lg:text-2xl font-inter text-white/90 dark:text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
            A collaborative space for IT pros, gamers, and digital creators to connect, code, and caffeinate.
          </p>
          
          {/* Email Signup Form */}
          <div className="mb-8">
            <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" role="form" aria-label="Email newsletter signup">
              <div className="flex-1">
                <label htmlFor="email-input" className="sr-only">Email address for updates</label>
                <input
                  id="email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email for updates"
                  className="w-full px-6 py-4 rounded-xl bg-white/10 dark:bg-gray-800/80 backdrop-blur-md border border-white/20 dark:border-gray-600 text-white dark:text-gray-100 placeholder-white/70 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:border-transparent transition-all duration-200"
                  required
                  aria-required="true"
                  aria-describedby="email-disclaimer"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-4 bg-techbrew-purple dark:bg-techbrew-purple text-white font-inter font-semibold rounded-xl hover:bg-techbrew-purple/80 dark:hover:bg-techbrew-purple/90 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent"
                aria-describedby="email-disclaimer"
              >
                {isSubmitted ? "Thanks!" : "Keep Me Posted"}
              </button>
            </form>
            <p id="email-disclaimer" className="text-sm text-white/70 dark:text-gray-400 mt-4 max-w-md mx-auto">
              By signing up, you agree to receive updates from TechBrew. We respect your privacy.
            </p>
          </div>
          
          {/* Investor Button */}
          <Link
            to="/investor"
            className="inline-block px-8 py-4 border-2 border-techbrew-orange text-techbrew-orange dark:text-techbrew-orange font-inter font-semibold rounded-xl hover:bg-techbrew-orange hover:text-white dark:hover:text-white transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-techbrew-orange focus:ring-offset-2 focus:ring-offset-transparent"
            aria-label="Request access to investor portal"
          >
            Request Investor Access
          </Link>
        </div>
      </section>

      {/* What We're Brewing Section - More Compact */}
      <section className="py-12 md:py-16 px-4 bg-white/5 dark:bg-gray-900/50 backdrop-blur-sm" aria-label="Our services">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-white dark:text-gray-100 mb-12">
            What We're Brewing
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8" role="list">
            {/* Card 1 */}
            <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 dark:border-gray-600/50 hover:bg-white/15 dark:hover:bg-gray-700/40 transition-all duration-300 transform hover:scale-105 focus-within:ring-2 focus-within:ring-techbrew-teal" role="listitem">
              <div className="bg-techbrew-orange/20 dark:bg-techbrew-orange/40 w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-6" aria-hidden="true">
                <Coffee className="w-7 h-7 md:w-8 md:h-8 text-techbrew-orange" />
              </div>
              <h3 className="text-lg md:text-xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
                Specialty Coffee & Snacks
              </h3>
              <p className="text-white/80 dark:text-gray-300 font-inter text-sm md:text-base">
                Fuel your day with craft coffee, protein shakes, and fresh bites.
              </p>
            </div>
            
            {/* Card 2 */}
            <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 dark:border-gray-600/50 hover:bg-white/15 dark:hover:bg-gray-700/40 transition-all duration-300 transform hover:scale-105 focus-within:ring-2 focus-within:ring-techbrew-teal" role="listitem">
              <div className="bg-techbrew-teal/20 dark:bg-techbrew-teal/40 w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-6" aria-hidden="true">
                <Code className="w-7 h-7 md:w-8 md:h-8 text-techbrew-teal" />
              </div>
              <h3 className="text-lg md:text-xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
                Collaborative Tech Workspace
              </h3>
              <p className="text-white/80 dark:text-gray-300 font-inter text-sm md:text-base">
                From gaming rigs to solder stations, we've got your creative workflow covered.
              </p>
            </div>
            
            {/* Card 3 */}
            <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 dark:border-gray-600/50 hover:bg-white/15 dark:hover:bg-gray-700/40 transition-all duration-300 transform hover:scale-105 focus-within:ring-2 focus-within:ring-techbrew-teal" role="listitem">
              <div className="bg-techbrew-purple/20 dark:bg-techbrew-purple/40 w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-6" aria-hidden="true">
                <Users className="w-7 h-7 md:w-8 md:h-8 text-techbrew-purple" />
              </div>
              <h3 className="text-lg md:text-xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
                Events & Community
              </h3>
              <p className="text-white/80 dark:text-gray-300 font-inter text-sm md:text-base">
                Coding nights, game tournaments, and networking meetups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join the Community Section - More Compact */}
      <section className="py-12 md:py-16 px-4" aria-label="Social media and community">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-white dark:text-gray-100 mb-6 md:mb-8">
            Join the Community
          </h2>
          
          <p className="text-lg md:text-xl text-white/90 dark:text-gray-200 font-inter mb-8 md:mb-12 max-w-2xl mx-auto">
            Follow us for sneak peeks and behind-the-scenes updates as we build Nashville's tech café.
          </p>
          
          {/* Social Media Icons */}
          <nav aria-label="Social media links">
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
          </nav>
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
              TechBrew is a privately held startup. The information provided on this site is for general informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy any securities. Investment opportunities are available only to qualified investors through our secure investor portal.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
