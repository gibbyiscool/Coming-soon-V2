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
