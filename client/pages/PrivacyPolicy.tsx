import { Link } from "react-router-dom";
import { ArrowLeft, Shield, Eye, Database, Trash2 } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function PrivacyPolicy() {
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
            Privacy Policy
          </h1>
          <p className="text-lg text-white/90 dark:text-gray-200 font-inter">
            The brutally honest truth about what we do with your data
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
              <Shield className="w-6 h-6 text-techbrew-teal" />
              <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100">
                Look, we're not Facebook
              </h2>
            </div>
            <p className="text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              We're just a tech café that hasn't even opened yet. We're not trying to build a surveillance empire or sell your data to sketchy advertisers. This policy explains what we collect, why we collect it, and what we do with it. Spoiler alert: it's pretty boring.
            </p>
          </section>

          {/* What We Collect */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-6 h-6 text-techbrew-orange" />
              <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100">
                What we collect (spoiler: not much)
              </h2>
            </div>
            <div className="space-y-4 text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              <p>
                <strong className="text-white dark:text-gray-100">Email addresses:</strong> When you sign up for updates, we store your email. Revolutionary concept, we know.
              </p>
              <p>
                <strong className="text-white dark:text-gray-100">Basic analytics:</strong> We use standard web analytics to see how many people visit our site and which pages they find least boring. We can't identify you personally from this data, and frankly, we don't want to.
              </p>
              <p>
                <strong className="text-white dark:text-gray-100">Cookies:</strong> We use a few cookies to remember your theme preference (dark mode is obviously superior) and basic site functionality. No tracking, no creepy behavior.
              </p>
            </div>
          </section>

          {/* What We Don't Do */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Trash2 className="w-6 h-6 text-techbrew-purple" />
              <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100">
                What we DON'T do (the good stuff)
              </h2>
            </div>
            <div className="space-y-3 text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              <p>• We don't sell your data. Period. End of story.</p>
              <p>• We don't share your email with third parties (except our email service provider, obviously)</p>
              <p>• We don't track you across the internet like some digital stalker</p>
              <p>• We don't use your data for advertising (we're a café, not an ad agency)</p>
              <p>• We don't store unnecessary personal information</p>
            </div>
          </section>

          {/* How We Use Your Data */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-6 h-6 text-techbrew-teal" />
              <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100">
                How we use your data
              </h2>
            </div>
            <div className="space-y-4 text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              <p>
                <strong className="text-white dark:text-gray-100">Email updates:</strong> If you sign up for our newsletter, we'll send you updates about TechBrew. That's it. No spam, no daily deals, no "You won't believe what happened next!" clickbait.
              </p>
              <p>
                <strong className="text-white dark:text-gray-100">Site improvements:</strong> We use analytics to make our website less terrible. If everyone bounces from a particular page, we'll probably fix it.
              </p>
              <p>
                <strong className="text-white dark:text-gray-100">Legal compliance:</strong> Sometimes lawyers make us keep records. We keep the minimum required by law and nothing more.
              </p>
            </div>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
              Your rights (yes, you have them)
            </h2>
            <div className="space-y-3 text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              <p>• <strong>Unsubscribe:</strong> Click the unsubscribe link in any email. It actually works.</p>
              <p>• <strong>Data deletion:</strong> Want us to delete your data? Just ask. We'll comply faster than you can say "GDPR."</p>
              <p>• <strong>Data access:</strong> Want to see what data we have? We'll send it to you (spoiler: it's probably just your email).</p>
              <p>• <strong>Corrections:</strong> If we somehow got your email wrong, let us know and we'll fix it.</p>
            </div>
          </section>

          {/* Security */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
              Security (we're not amateurs)
            </h2>
            <p className="text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              We use industry-standard security practices to protect your data. SSL encryption, secure servers, the whole nine yards. We're not going to leave your email address on a Post-it note stuck to a computer in a coffee shop. That would be ironic, but also stupid.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white dark:text-gray-100 mb-4">
              Questions? Complaints? Existential dread?
            </h2>
            <p className="text-white/80 dark:text-gray-300 font-inter leading-relaxed">
              If you have questions about this privacy policy, or if you want to exercise any of your rights, just email us. We're real people who actually read and respond to emails. Wild concept in 2024, we know.
            </p>
            <p className="text-techbrew-teal font-inter mt-4">
              privacy@techbrew.cafe
            </p>
          </section>

          {/* Footer note */}
          <div className="border-t border-white/20 dark:border-gray-600/50 pt-6 mt-8">
            <p className="text-sm text-white/70 dark:text-gray-400 font-inter italic">
              This privacy policy is written in plain English because legal jargon is the enemy of transparency. If something changes, we'll update this page and let you know.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
