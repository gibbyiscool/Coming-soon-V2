import { useState } from "react";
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
    <div className="min-h-screen bg-gradient-to-br from-techbrew-purple to-techbrew-teal dark:from-techbrew-purple/80 dark:to-techbrew-teal/80 transition-colors duration-300">
      {/* Theme Toggle */}
      <ThemeToggle />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        {/* Animated particles background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-white/5 dark:bg-white/10 rounded-full blur-3xl animate-pulse -top-48 -left-48"></div>
          <div className="absolute w-64 h-64 bg-white/5 dark:bg-white/10 rounded-full blur-2xl animate-pulse delay-1000 top-1/3 right-0"></div>
          <div className="absolute w-80 h-80 bg-white/5 dark:bg-white/10 rounded-full blur-3xl animate-pulse delay-500 bottom-0 left-1/3"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          {/* Logo Area - More prominent */}
          <div className="mb-16">
            <div className="w-20 h-20 mx-auto mb-6 bg-white/10 dark:bg-white/20 backdrop-blur-md rounded-2xl border border-white/20 flex items-center justify-center">
              <h1 className="text-2xl font-poppins font-bold text-white">TB</h1>
            </div>
            <h1 className="text-3xl md:text-4xl font-poppins font-bold text-white">
              TechBrew
            </h1>
          </div>
          
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-poppins font-bold text-white mb-6 leading-tight">
            Innovation Starts with a Sip
          </h1>
          
          {/* Subheadline */}
          <h2 className="text-lg md:text-xl lg:text-2xl font-inter text-white/90 dark:text-white/95 mb-12 max-w-3xl mx-auto leading-relaxed">
            A collaborative space for IT pros, gamers, and digital creators to connect, code, and caffeinate.
          </h2>
          
          {/* Email Signup Form */}
          <div className="mb-8">
            <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email for updates"
                  className="w-full px-6 py-4 rounded-xl bg-white/10 dark:bg-white/20 backdrop-blur-md border border-white/20 dark:border-white/30 text-white placeholder-white/70 dark:placeholder-white/80 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:border-transparent transition-all duration-200"
                  required
                />
              </div>
              <button
                type="submit"
                className="px-8 py-4 bg-techbrew-purple dark:bg-techbrew-purple/90 text-white font-inter font-semibold rounded-xl hover:bg-techbrew-purple/80 dark:hover:bg-techbrew-purple/70 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-techbrew-teal"
              >
                {isSubmitted ? "Thanks!" : "Keep Me Posted"}
              </button>
            </form>
            <p className="text-sm text-white/70 dark:text-white/80 mt-4 max-w-md mx-auto">
              By signing up, you agree to receive updates from TechBrew. We respect your privacy.
            </p>
          </div>
          
          {/* Investor Button */}
          <button className="px-8 py-4 border-2 border-techbrew-orange text-techbrew-orange font-inter font-semibold rounded-xl hover:bg-techbrew-orange hover:text-white transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-techbrew-orange">
            Request Investor Access
          </button>
        </div>
      </section>

      {/* What We're Brewing Section - More Compact */}
      <section className="py-12 md:py-16 px-4 bg-white/5 dark:bg-black/20 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-white mb-12">
            What We're Brewing
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {/* Card 1 */}
            <div className="bg-white/10 dark:bg-white/5 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 dark:border-white/10 hover:bg-white/15 dark:hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
              <div className="bg-techbrew-orange/20 dark:bg-techbrew-orange/30 w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-6">
                <Coffee className="w-7 h-7 md:w-8 md:h-8 text-techbrew-orange" />
              </div>
              <h3 className="text-lg md:text-xl font-poppins font-bold text-white mb-4">
                Specialty Coffee & Snacks
              </h3>
              <p className="text-white/80 dark:text-white/85 font-inter text-sm md:text-base">
                Fuel your day with craft coffee, protein shakes, and fresh bites.
              </p>
            </div>
            
            {/* Card 2 */}
            <div className="bg-white/10 dark:bg-white/5 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 dark:border-white/10 hover:bg-white/15 dark:hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
              <div className="bg-techbrew-teal/20 dark:bg-techbrew-teal/30 w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-6">
                <Code className="w-7 h-7 md:w-8 md:h-8 text-techbrew-teal" />
              </div>
              <h3 className="text-lg md:text-xl font-poppins font-bold text-white mb-4">
                Collaborative Tech Workspace
              </h3>
              <p className="text-white/80 dark:text-white/85 font-inter text-sm md:text-base">
                From gaming rigs to solder stations, we've got your creative workflow covered.
              </p>
            </div>
            
            {/* Card 3 */}
            <div className="bg-white/10 dark:bg-white/5 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 dark:border-white/10 hover:bg-white/15 dark:hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
              <div className="bg-techbrew-purple/20 dark:bg-techbrew-purple/30 w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7 md:w-8 md:h-8 text-techbrew-purple" />
              </div>
              <h3 className="text-lg md:text-xl font-poppins font-bold text-white mb-4">
                Events & Community
              </h3>
              <p className="text-white/80 dark:text-white/85 font-inter text-sm md:text-base">
                Coding nights, game tournaments, and networking meetups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join the Community Section - More Compact */}
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-white mb-6 md:mb-8">
            Join the Community
          </h2>
          
          <p className="text-lg md:text-xl text-white/90 dark:text-white/95 font-inter mb-8 md:mb-12 max-w-2xl mx-auto">
            Follow us for sneak peeks and behind-the-scenes updates as we build Nashville's tech café.
          </p>
          
          {/* Social Media Icons */}
          <div className="flex justify-center gap-6 md:gap-8">
            <a 
              href="#" 
              className="bg-white/10 dark:bg-white/5 backdrop-blur-md w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-white/15 transition-all duration-200 transform hover:scale-110"
            >
              <Linkedin className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </a>
            <a 
              href="#" 
              className="bg-white/10 dark:bg-white/5 backdrop-blur-md w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-white/15 transition-all duration-200 transform hover:scale-110"
            >
              <Instagram className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </a>
            <a 
              href="#" 
              className="bg-white/10 dark:bg-white/5 backdrop-blur-md w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-white/15 transition-all duration-200 transform hover:scale-110"
            >
              <Twitter className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer - More Compact */}
      <footer className="py-12 md:py-16 px-4 bg-black/20 dark:bg-black/40 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          {/* Logo */}
          <div className="text-center mb-6 md:mb-8">
            <h3 className="text-xl md:text-2xl font-poppins font-bold text-white">TechBrew</h3>
          </div>
          
          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-8 md:mb-12">
            <a href="#" className="text-white/80 dark:text-white/85 hover:text-white font-inter transition-colors text-sm md:text-base">
              Privacy Policy
            </a>
            <a href="#" className="text-white/80 dark:text-white/85 hover:text-white font-inter transition-colors text-sm md:text-base">
              Terms of Service
            </a>
            <a href="#" className="text-white/80 dark:text-white/85 hover:text-white font-inter transition-colors text-sm md:text-base">
              Investor Portal
            </a>
          </div>
          
          {/* Legal Disclaimer */}
          <div className="text-center text-xs md:text-sm text-white/70 dark:text-white/75 font-inter max-w-4xl mx-auto leading-relaxed">
            <p>
              TechBrew is a privately held startup. The information provided on this site is for general informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy any securities. Investment opportunities are available only to qualified investors through our secure investor portal.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
