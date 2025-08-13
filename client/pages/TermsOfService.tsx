import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Gavel,
  Zap,
  Coffee,
  Scale,
  AlertTriangle,
  Heart,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function TermsOfService() {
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

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-16">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 mb-8 transition-colors focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent rounded px-2 py-1"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Safety
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Gavel className="h-8 w-8 text-techbrew-purple" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 font-poppins">
              Terms of Service
            </h1>
            <div className="bg-red-500/20 text-red-700 dark:text-red-400 border border-red-500/30 px-3 py-1 rounded-full text-sm font-semibold">
              Actually Read This
            </div>
          </div>
          <p className="text-lg text-gray-700 dark:text-gray-200 max-w-2xl mx-auto font-inter">
            The legal stuff you won't read but probably should. We tried to make
            it less boring than watching paint dry.
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-inter mt-2">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Last Updated Card */}
        <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 border border-gray-200/60 dark:border-gray-600/50 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Last Updated
              </p>
              <p className="font-semibold text-gray-900 dark:text-gray-100">
                {new Date().toLocaleDateString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Version
              </p>
              <p className="font-semibold text-gray-900 dark:text-gray-100">
                1.0 (Pre-Launch Edition)
              </p>
            </div>
          </div>
        </div>

        {/* TL;DR Section */}
        <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50 mb-8 bg-gradient-to-br from-techbrew-purple/10 to-techbrew-teal/10">
          <div className="flex items-center gap-2 mb-6">
            <Zap className="w-5 h-5 text-techbrew-orange" />
            <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100">
              TL;DR (Because We Know You Won't Read It All)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <h4 className="font-semibold text-green-600 dark:text-green-400">
                ✅ What You Can Do:
              </h4>
              <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                <li>• Sign up for our launch updates</li>
                <li>• Share our site with fellow caffeine addicts</li>
                <li>• Get excited about Nashville's future tech café</li>
                <li>• Follow our social media for sneak peeks</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-red-600 dark:text-red-400">
                ❌ What You Can't Do:
              </h4>
              <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                <li>• Spam our email list with crypto offers</li>
                <li>• Pretend to be TechBrew on social media</li>
                <li>• Steal our brilliant coming soon page design</li>
                <li>• Be a jerk to our community (even online)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Main Terms */}
        <div className="space-y-8">
          {/* Section 1 */}
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50">
            <div className="flex items-center gap-2 mb-6">
              <Coffee className="w-5 h-5 text-techbrew-orange" />
              <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100">
                1. Welcome to TechBrew (You're Here, Congrats!)
              </h2>
            </div>

            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p className="font-inter">
                By using our coming soon site, signing up for updates, or even
                just breathing while looking at our logo, you agree to these
                terms. If you don't agree, there's a Starbucks down the street.
                We won't judge you. Much.
              </p>
              <p className="font-inter">
                TechBrew is a future coffee shop that will happen to have tech
                stuff, not a tech company that happens to serve coffee. This
                distinction matters to exactly three lawyers and our accountant.
              </p>
              <div className="bg-gray-50/50 dark:bg-gray-700/30 p-4 rounded-xl">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Translation:</strong> You're agreeing to play nice
                  while we build our sandbox. We're not open yet, but when we
                  are, we'll provide coffee and workspace, you provide money and
                  hopefully good vibes.
                </p>
              </div>
              <div className="bg-gray-50/50 dark:bg-gray-700/30 p-4 rounded-xl">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Disclaimer:</strong> Starbucks is a registered
                  trademark of Starbucks Corporation. We are not affiliated with
                  them — they just happen to be everywhere.
                </p>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50">
            <div className="flex items-center gap-2 mb-6">
              <Scale className="w-5 h-5 text-techbrew-teal" />
              <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100">
                2. Email Signup Shenanigans
              </h2>
            </div>

            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p className="font-inter">
                Right now, the only account-ish thing we have is our email list.
                When signing up for updates:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-techbrew-orange mt-1">•</span>
                  <span>
                    Don't use fake emails. We're not the FBI, but we'll know
                    when our launch emails bounce.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-techbrew-orange mt-1">•</span>
                  <span>
                    One email per human. Yes, your dog is adorable, but no
                    newsletter for Fluffy.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-techbrew-orange mt-1">•</span>
                  <span>
                    We'll send you cool updates, not spam. If your little
                    brother signs you up for every tech newsletter, that's a
                    family issue.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Section 3 */}
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50">
            <div className="flex items-center gap-2 mb-6">
              <AlertTriangle className="w-5 h-5 text-techbrew-purple" />
              <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100">
                3. The Rules (aka "Don't Be That Person")
              </h2>
            </div>

            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p className="font-semibold font-inter">
                Forbidden Activities (Even Before We Open):
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-red-600 dark:text-red-400">
                    Digital Crimes:
                  </h4>
                  <ul className="space-y-1 text-sm">
                    <li>
                      • Trying to hack our coming soon page (it's just HTML,
                      genius)
                    </li>
                    <li>• Spam our contact forms with crypto schemes</li>
                    <li>• Impersonating TechBrew on social media</li>
                    <li>• Stealing our logo for your own coffee shop</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-red-600 dark:text-red-400">
                    Social Crimes:
                  </h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Trolling our social media posts</li>
                    <li>• Sharing our emails without permission</li>
                    <li>
                      • Making our future baristas cry (they have feelings)
                    </li>
                    <li>• Spreading false rumors about our opening date</li>
                  </ul>
                </div>
              </div>
              <div className="bg-gray-50/50 dark:bg-gray-700/30 p-4 rounded-xl">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Violation Policy:</strong> Since we're not open yet,
                  violations mostly result in disappointed sighs and being
                  removed from our email list. When we open, it'll be dirty
                  looks and decaf coffee. Forever.
                </p>
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50">
            <div className="flex items-center gap-2 mb-6">
              <Heart className="w-5 h-5 text-techbrew-teal" />
              <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100">
                4. Future Payment & Subscriptions (Money Eventually Talks)
              </h2>
            </div>

            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p className="font-inter">
                We're not charging anyone anything yet, but when we open, we'll
                accept money in exchange for goods and services. Revolutionary
                business model, we know.
              </p>
              <div className="space-y-3">
                <h4 className="font-medium text-gray-900 dark:text-gray-100">
                  Future Subscription Fine Print:
                </h4>
                <ul className="space-y-2 ml-6">
                  <li className="flex items-start gap-2">
                    <span className="text-techbrew-teal mt-1">•</span>
                    <span>
                      When we launch memberships, they'll renew monthly (mind =
                      blown)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-techbrew-teal mt-1">•</span>
                    <span>
                      You'll be able to cancel anytime, but we'll miss you
                      terribly
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-techbrew-teal mt-1">•</span>
                    <span>
                      Refunds will be like unicorns - rare but possible
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-techbrew-teal mt-1">•</span>
                    <span>
                      Price changes will be announced with reasonable notice
                      (not via interpretive dance)
                    </span>
                  </li>
                </ul>
              </div>
              <p className="text-sm italic">
                Pro tip: For now, everything is free because we don't exist yet.
                When we do, we'll let you know about pricing through our
                newsletter.
              </p>
            </div>
          </div>

          {/* Section 5 */}
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50">
            <div className="flex items-center gap-2 mb-6">
              <Gavel className="w-5 h-5 text-techbrew-purple" />
              <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100">
                5. The Boring Legal Stuff
              </h2>
            </div>

            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2 text-gray-900 dark:text-gray-100">
                    Limitation of Liability:
                  </h4>
                  <p className="text-sm">
                    If our coming soon page gives you FOMO, that's on you. If it
                    crashes your browser, that's probably also on you (update
                    your browser, it's 2025). We're not responsible for any
                    existential crises that may occur while waiting for us to
                    open.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2 text-gray-900 dark:text-gray-100">
                    Intellectual Property:
                  </h4>
                  <p className="text-sm">
                    Our logo, website design, and brilliant coming soon copy are
                    ours. Your amazing startup idea that you'll never tell us
                    about remains yours (but maybe don't email it to us just in
                    case).
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2 text-gray-900 dark:text-gray-100">
                    Privacy:
                  </h4>
                  <p className="text-sm">
                    We collect emails like everyone else, but we promise not to
                    sell your soul to the highest bidder. See our{" "}
                    <Link
                      to="/privacy"
                      className="text-techbrew-teal hover:underline"
                    >
                      Privacy Policy
                    </Link>{" "}
                    for the thrilling details.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 6 */}
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-5 h-5 text-techbrew-orange" />
              <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100">
                6. Changes to These Terms
              </h2>
            </div>

            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p className="font-inter">
                We might update these terms occasionally when our lawyers have
                nothing better to do, or when we actually open and need real
                terms. When we do, we'll let you know through:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-green-600 dark:text-green-400 mb-2">
                    Actual Methods:
                  </h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Email notifications (if you're subscribed)</li>
                    <li>• Website banners and announcements</li>
                    <li>• Social media posts</li>
                    <li>• Carrier pigeons (just kidding)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-techbrew-teal mb-2">
                    Notice Periods:
                  </h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Minor changes: 7 days notice</li>
                    <li>• Major changes: 30 days notice</li>
                    <li>• Emergency changes: Immediate (safety issues)</li>
                    <li>• Opening changes: Lots of advance notice!</li>
                  </ul>
                </div>
              </div>

              <p className="text-sm">
                Continued use of our site means you accept the changes. If you
                don't like them, you can always unsubscribe and make coffee at
                home with your Keurig. We won't judge. Okay, we'll judge a
                little.
              </p>

              <div className="bg-gray-50/50 dark:bg-gray-700/30 p-4 rounded-xl">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Pro Tip:</strong> We actually read feedback on our
                  terms and policies. If something seems unreasonable or
                  unclear, let us know. We're not trying to be evil here, we
                  just want to serve great coffee.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-200/60 dark:border-gray-600/50 bg-gradient-to-r from-techbrew-orange/10 to-techbrew-teal/10">
            <h2 className="text-2xl font-poppins font-bold text-gray-900 dark:text-gray-100 text-center mb-6">
              Questions? Complaints? Love Letters?
            </h2>

            <div className="text-center space-y-6">
              <p className="text-gray-700 dark:text-gray-300 font-inter">
                If you actually read this entire document, we're impressed. If
                you have questions about these terms, reach out:
              </p>

              <div className="bg-gray-50/50 dark:bg-gray-700/30 p-4 rounded-xl">
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <p>
                    📧 legal@techbrewlab.com (monitored by humans, not bots)
                  </p>
                  <p>
                    ☕ Or just wait for us to open and ask our baristas (they'll
                    probably redirect you to email)
                  </p>
                </div>
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                Disclaimer: Our lawyers made us include their email. They're
                probably busier than you think reading terms of service for a
                coffee shop that doesn't exist yet.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-gray-300/50 dark:border-gray-600/50">
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 font-inter">
              These terms are governed by the laws of Tennessee and common
              sense. Any disputes will be settled over coffee when we actually
              exist, like civilized humans.
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Effective Date: {new Date().toLocaleDateString()} | Version 1.0
              (Pre-Launch)
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="inline-flex items-center justify-center px-6 py-3 font-semibold text-white transition focus:outline-none focus:ring-2 focus:ring-techbrew-purple focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-60 transform hover:scale-105 rounded-xl"
                style={{ background: "#7A4AFF" }}
              >
                <span
                  className="absolute inset-0 rounded-xl"
                  style={{ boxShadow: "0 8px 24px rgba(122,74,255,0.35)" }}
                />
                <span className="relative">I Understand (Sort Of)</span>
              </Link>
              <Link
                to="/privacy"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-techbrew-teal text-techbrew-teal dark:text-techbrew-teal font-inter font-semibold rounded-xl hover:bg-techbrew-teal hover:text-white dark:hover:text-white transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent"
              >
                Read the Privacy Policy Too
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
