import { Link } from "react-router-dom";
import { ArrowLeft, Lock, Mail, Phone, Building } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { useState } from "react";

export default function InvestorPortal() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    investmentAmount: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Investor inquiry submitted:", formData);
    // Handle form submission here
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen min-h-[100dvh] w-full bg-gradient-to-br from-techbrew-purple to-techbrew-teal dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <ThemeToggle />

      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-white/80 dark:text-gray-300 hover:text-white dark:hover:text-gray-100 mb-8 transition-colors focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent rounded px-2 py-1"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="bg-white/10 dark:bg-gray-800/30 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Lock className="w-10 h-10 text-techbrew-orange" />
          </div>
          <h1 className="text-4xl md:text-5xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
            Investor Portal
          </h1>
          <p className="text-lg text-white/90 dark:text-gray-200 font-inter">
            Interested in investing? Let's talk.
          </p>
        </div>

        {/* Content */}
        <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-white/20 dark:border-gray-600/50">
          {/* Disclaimer */}
          <div className="bg-techbrew-orange/20 dark:bg-techbrew-orange/30 rounded-xl p-6 mb-8 border border-techbrew-orange/30">
            <h2 className="text-xl font-poppins font-bold text-white dark:text-gray-100 mb-3">
              Investment Disclaimer
            </h2>
            <p className="text-white/90 dark:text-gray-200 font-inter text-sm leading-relaxed">
              This portal is for qualified investors only. Investment
              opportunities are subject to securities regulations and are
              available only to accredited investors. This form does not
              constitute an offer to sell securities.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-white dark:text-gray-100 font-inter font-medium mb-2"
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/10 dark:bg-gray-800/50 border border-white/20 dark:border-gray-600 text-white dark:text-gray-100 placeholder-white/60 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-techbrew-teal"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-white dark:text-gray-100 font-inter font-medium mb-2"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/10 dark:bg-gray-800/50 border border-white/20 dark:border-gray-600 text-white dark:text-gray-100 placeholder-white/60 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-techbrew-teal"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="block text-white dark:text-gray-100 font-inter font-medium mb-2"
                >
                  Company/Organization
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 dark:bg-gray-800/50 border border-white/20 dark:border-gray-600 text-white dark:text-gray-100 placeholder-white/60 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-techbrew-teal"
                  placeholder="Your company"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-white dark:text-gray-100 font-inter font-medium mb-2"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 dark:bg-gray-800/50 border border-white/20 dark:border-gray-600 text-white dark:text-gray-100 placeholder-white/60 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-techbrew-teal"
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="investmentAmount"
                className="block text-white dark:text-gray-100 font-inter font-medium mb-2"
              >
                Investment Interest Range
              </label>
              <select
                id="investmentAmount"
                name="investmentAmount"
                value={formData.investmentAmount}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/10 dark:bg-gray-800/50 border border-white/20 dark:border-gray-600 text-white dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-techbrew-teal"
              >
                <option value="">Select range</option>
                <option value="$25k-$50k">$25,000 - $50,000</option>
                <option value="$50k-$100k">$50,000 - $100,000</option>
                <option value="$100k-$250k">$100,000 - $250,000</option>
                <option value="$250k+">$250,000+</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-white dark:text-gray-100 font-inter font-medium mb-2"
              >
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-white/10 dark:bg-gray-800/50 border border-white/20 dark:border-gray-600 text-white dark:text-gray-100 placeholder-white/60 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-techbrew-teal resize-none"
                placeholder="Tell us about your investment interests and experience..."
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-techbrew-purple dark:bg-techbrew-purple text-white font-inter font-semibold rounded-xl hover:bg-techbrew-purple/80 dark:hover:bg-techbrew-purple/90 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent"
            >
              Submit Investor Inquiry
            </button>
          </form>

          {/* Additional Info */}
          <div className="mt-8 pt-8 border-t border-white/20 dark:border-gray-600/50">
            <p className="text-sm text-white/70 dark:text-gray-400 font-inter text-center">
              All inquiries are reviewed by our team. Qualified investors will
              be contacted within 5-7 business days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
