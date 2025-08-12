import { Link } from "react-router-dom";
import { ArrowLeft, FileText, AlertTriangle, Coffee, Gavel } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-techbrew-purple to-techbrew-teal dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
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
          <h1 className="text-4xl md:text-5xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
            Terms of Service
          </h1>
          <p className="text-lg text-white/90 dark:text-gray-200 font-inter">
            The legal stuff that keeps our lawyers happy
          </p>
          <p className="text-sm text-white/70 dark:text-gray-400 font-inter mt-2">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Content */}
        <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-white/20 dark:border-gray-600/50 space-y-8">
          
          {/* Introduction */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-techbrew-teal" />
              <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100">
                Welcome to the fine print
              </h2>
            </div>
            <p className="text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              These Terms of Service ("Terms") govern your use of the TechBrew website and services. By using our site, you agree to these terms. If you don't agree, well, the internet is a big place—you'll find something else to do.
            </p>
          </section>

          {/* What TechBrew Is */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Coffee className="w-6 h-6 text-techbrew-orange" />
              <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100">
                What TechBrew actually is
              </h2>
            </div>
            <p className="text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              TechBrew is a tech café and collaborative workspace that doesn't exist yet. Right now, this website is basically a fancy "coming soon" page with delusions of grandeur. We're working on opening a physical location in Nashville where tech folks can code, game, and consume unhealthy amounts of caffeine.
            </p>
          </section>

          {/* User Conduct */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-techbrew-purple" />
              <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100">
                Don't be a terrible person
              </h2>
            </div>
            <div className="space-y-4 text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              <p>By using our website, you agree not to:</p>
              <div className="space-y-2 ml-4">
                <p>• Hack our website (we're not that interesting, promise)</p>
                <p>• Submit fake email addresses just to mess with us</p>
                <p>• Use our contact forms to send spam or malware</p>
                <p>• Impersonate TechBrew or our staff (why would you want to?)</p>
                <p>• Do anything illegal or that would make our lawyers cry</p>
                <p>• Attempt to reverse engineer our cutting-edge "email signup" technology</p>
              </div>
            </div>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
              Our stuff is our stuff
            </h2>
            <p className="text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              The TechBrew name, logo, website design, and content are owned by us. You can't use them without permission. This doesn't mean we'll sue you for mentioning us on social media—we're not <em>that</em> litigious. Just don't steal our brand and open a competing café called "TechBrew" down the street. That would be awkward.
            </p>
          </section>

          {/* Email List */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
              About that email list
            </h2>
            <div className="space-y-4 text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              <p>
                If you sign up for our email updates, you'll receive occasional emails about TechBrew's progress. We won't spam you with daily messages or try to sell you crypto. You can unsubscribe anytime by clicking the unsubscribe link or just emailing us.
              </p>
              <p>
                Pro tip: Use a real email address. Fake emails don't help anyone, and you'll miss out on actual updates about when we're opening.
              </p>
            </div>
          </section>

          {/* Investment Disclaimers */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
              Investment stuff (the boring but important part)
            </h2>
            <div className="space-y-4 text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              <p>
                TechBrew is a privately held startup. This website is not an offer to sell securities, and we're not trying to take your money through this website. If you're interested in investing, there's a separate investor portal with its own terms and conditions.
              </p>
              <p>
                <strong className="text-white dark:text-gray-100">Translation:</strong> Don't send us money based on this website alone. Investment opportunities are available only to qualified investors through proper legal channels.
              </p>
            </div>
          </section>

          {/* Disclaimers */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Gavel className="w-6 h-6 text-techbrew-teal" />
              <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100">
                Disclaimers (aka "cover our butts")
              </h2>
            </div>
            <div className="space-y-4 text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              <p>
                This website is provided "as is" without any warranties. We try to keep everything accurate and up-to-date, but we're human and sometimes humans make mistakes.
              </p>
              <p>
                We're not responsible if our website somehow breaks your computer, ruins your day, or causes you to question your life choices. That's between you and your computer/day/existential crisis.
              </p>
              <p>
                <strong className="text-white dark:text-gray-100">Maximum liability:</strong> If something goes catastrophically wrong and it's somehow our fault, our total liability is limited to $100. That should cover a nice dinner to help you forget about whatever went wrong.
              </p>
            </div>
          </section>

          {/* Changes to Terms */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
              We might change these terms
            </h2>
            <p className="text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              We reserve the right to update these terms as needed. If we make significant changes, we'll let you know. We won't sneak in anything shady—we're building a café, not planning world domination.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
              Legal jurisdiction
            </h2>
            <p className="text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              These terms are governed by the laws of Tennessee, USA. If we end up in court (hopefully we won't), it'll be in Nashville. At least you'll get to visit Music City.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
              Questions about these terms?
            </h2>
            <p className="text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              If something in these terms doesn't make sense, or if you have questions, just email us. We'll explain it in plain English without the legal jargon.
            </p>
            <p className="text-techbrew-teal font-inter mt-4">
              legal@techbrewlab.com
            </p>
          </section>

          {/* Footer note */}
          <div className="border-t border-white/20 dark:border-gray-600/50 pt-6 mt-8">
            <p className="text-sm text-white/70 dark:text-gray-400 font-inter italic">
              These terms are written by humans for humans. No AI was harmed in the making of this document, though several cups of coffee were consumed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
