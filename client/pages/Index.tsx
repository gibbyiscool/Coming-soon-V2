import { useState } from "react";
import { Mail, Code, Coffee, Users, Linkedin, Instagram, Twitter } from "lucide-react";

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
    <div className="min-h-screen bg-gradient-to-br from-techbrew-purple to-techbrew-teal">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        {/* Animated particles background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse -top-48 -left-48"></div>
          <div className="absolute w-64 h-64 bg-white/5 rounded-full blur-2xl animate-pulse delay-1000 top-1/3 right-0"></div>
          <div className="absolute w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse delay-500 bottom-0 left-1/3"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-4">
              TechBrew
            </h1>
          </div>
          
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-poppins font-bold text-white mb-6 leading-tight">
            Innovation Starts with a Sip
          </h1>
          
          {/* Subheadline */}
          <h2 className="text-xl md:text-2xl font-inter text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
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
                  className="w-full px-6 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:border-transparent transition-all duration-200"
                  required
                />
              </div>
              <button
                type="submit"
                className="px-8 py-4 bg-techbrew-purple text-white font-inter font-semibold rounded-xl hover:bg-techbrew-purple/80 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-techbrew-teal"
              >
                {isSubmitted ? "Thanks!" : "Keep Me Posted"}
              </button>
            </form>
            <p className="text-sm text-white/70 mt-4 max-w-md mx-auto">
              By signing up, you agree to receive updates from TechBrew. We respect your privacy.
            </p>
          </div>
          
          {/* Investor Button */}
          <button className="px-8 py-4 border-2 border-techbrew-orange text-techbrew-orange font-inter font-semibold rounded-xl hover:bg-techbrew-orange hover:text-white transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-techbrew-orange">
            Request Investor Access
          </button>
        </div>
      </section>

      {/* What We're Brewing Section */}
      <section className="py-20 px-4 bg-white/5 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white text-center mb-16">
            What We're Brewing
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <div className="bg-techbrew-orange/20 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <Coffee className="w-8 h-8 text-techbrew-orange" />
              </div>
              <h3 className="text-xl font-poppins font-bold text-white mb-4">
                Specialty Coffee & Snacks
              </h3>
              <p className="text-white/80 font-inter">
                Fuel your day with craft coffee, protein shakes, and fresh bites.
              </p>
            </div>
            
            {/* Card 2 */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <div className="bg-techbrew-teal/20 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <Code className="w-8 h-8 text-techbrew-teal" />
              </div>
              <h3 className="text-xl font-poppins font-bold text-white mb-4">
                Collaborative Tech Workspace
              </h3>
              <p className="text-white/80 font-inter">
                From gaming rigs to solder stations, we've got your creative workflow covered.
              </p>
            </div>
            
            {/* Card 3 */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <div className="bg-techbrew-purple/20 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-techbrew-purple" />
              </div>
              <h3 className="text-xl font-poppins font-bold text-white mb-4">
                Events & Community
              </h3>
              <p className="text-white/80 font-inter">
                Coding nights, game tournaments, and networking meetups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join the Community Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-8">
            Join the Community
          </h2>
          
          <p className="text-xl text-white/90 font-inter mb-12 max-w-2xl mx-auto">
            Follow us for sneak peeks and behind-the-scenes updates as we build Nashville's tech café.
          </p>
          
          {/* Social Media Icons */}
          <div className="flex justify-center gap-8 mb-12">
            <a 
              href="#" 
              className="bg-white/10 backdrop-blur-md w-16 h-16 rounded-xl flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all duration-200 transform hover:scale-110"
            >
              <Linkedin className="w-8 h-8 text-white" />
            </a>
            <a 
              href="#" 
              className="bg-white/10 backdrop-blur-md w-16 h-16 rounded-xl flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all duration-200 transform hover:scale-110"
            >
              <Instagram className="w-8 h-8 text-white" />
            </a>
            <a 
              href="#" 
              className="bg-white/10 backdrop-blur-md w-16 h-16 rounded-xl flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all duration-200 transform hover:scale-110"
            >
              <Twitter className="w-8 h-8 text-white" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 bg-black/20 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          {/* Logo */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-poppins font-bold text-white">TechBrew</h3>
          </div>
          
          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            <a href="#" className="text-white/80 hover:text-white font-inter transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/80 hover:text-white font-inter transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-white/80 hover:text-white font-inter transition-colors">
              Investor Portal
            </a>
          </div>
          
          {/* Legal Disclaimer */}
          <div className="text-center text-sm text-white/70 font-inter max-w-4xl mx-auto leading-relaxed">
            <p>
              TechBrew is a privately held startup. The information provided on this site is for general informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy any securities. Investment opportunities are available only to qualified investors through our secure investor portal.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
