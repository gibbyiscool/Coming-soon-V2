import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Code,
  Coffee,
  Users,
  Linkedin,
  Instagram,
  Youtube,
  ArrowRight,
  Rocket,
  Shield,
  Lightbulb,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { EmailSignupRequest, EmailSignupResponse } from "@shared/api";

export default function Index() {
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
        <div
          className="absolute w-88 h-88 bg-techbrew-orange/20 dark:bg-techbrew-orange/15 rounded-full blur-3xl particle-slow-pulse particle-float-v top-3/4 right-0"
          style={{ animationDelay: "1.5s, 0.5s" }}
        ></div>

        {/* Additional particles for more color */}
        <div
          className="absolute w-52 h-52 bg-techbrew-teal/15 dark:bg-techbrew-teal/10 rounded-full blur-2xl particle-slow-pulse particle-float-d top-1/2 left-1/4"
          style={{ animationDelay: "4s, 2.5s" }}
        ></div>
        <div
          className="absolute w-44 h-44 bg-techbrew-purple/15 dark:bg-techbrew-purple/10 rounded-full blur-xl particle-slow-pulse particle-float-c bottom-1/3 right-1/3"
          style={{ animationDelay: "3.5s, 5s" }}
        ></div>
        <div
          className="absolute w-68 h-68 bg-techbrew-orange/12 dark:bg-techbrew-orange/8 rounded-full blur-2xl particle-slow-pulse particle-float-h top-1/4 right-1/2"
          style={{ animationDelay: "2.5s, 3.5s" }}
        ></div>
        <div
          className="absolute w-36 h-36 bg-techbrew-teal/18 dark:bg-techbrew-teal/12 rounded-full blur-xl particle-slow-pulse particle-float-v bottom-2/3 left-1/2"
          style={{ animationDelay: "5s, 1s" }}
        ></div>
        <div
          className="absolute w-56 h-56 bg-techbrew-purple/12 dark:bg-techbrew-purple/8 rounded-full blur-2xl particle-slow-pulse particle-float-d top-3/5 right-1/5"
          style={{ animationDelay: "4.5s, 6s" }}
        ></div>
        <div
          className="absolute w-48 h-48 bg-techbrew-orange/15 dark:bg-techbrew-orange/10 rounded-full blur-xl particle-slow-pulse particle-float-c bottom-1/5 left-3/4"
          style={{ animationDelay: "6s, 4s" }}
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

      {/* Hero Section with Logo */}
      <section
        className="relative pt-20 md:pt-28 pb-10 md:pb-14 px-4"
        aria-label="Hero section"
      >
        <div className="relative z-10 max-w-6xl mx-auto" id="main-content">
          {/* Logo */}
          <div className="mb-8 flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-500">
            <img
              src="https://bsslknboddfiqpqvvktj.supabase.co/storage/v1/object/sign/logo/Logo.webp?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yZjIwODY3NC01ODY2LTQ4ZWMtYjYwZi00ZjM4MDgzZGQyOWYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJsb2dvL0xvZ28ud2VicCIsImlhdCI6MTc1NTAzOTc0OSwiZXhwIjoxNzg2NTc1NzQ5fQ.Qi_JM9MyfdkMaZ2ejFbR7KudqKOkibiiTh65Cbl5Bag"
              alt="TechBrew logo"
              className="h-20 w-auto"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-12 md:gap-8 items-center">
            {/* Left Side - Main Content */}
            <div className="md:col-span-7">
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-900 dark:text-gray-100 font-poppins animate-in fade-in slide-in-from-bottom-4 duration-700 delay-75 drop-shadow-lg">
                Innovation Starts with a Sip
              </h1>

              <p className="mt-3 md:mt-4 text-gray-700 dark:text-gray-200 text-base md:text-lg max-w-2xl font-inter animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 drop-shadow-md">
                A collaborative space for IT pros, gamers, and digital creators
                to connect, code, and caffeinate.
              </p>

              <div className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                {/* Email Signup Form with Glass Panel */}
                <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-3 md:p-4 border border-gray-200/60 dark:border-gray-600/50 shadow-lg">
                  <form
                    onSubmit={handleEmailSubmit}
                    className="flex flex-col sm:flex-row gap-3"
                    role="form"
                    aria-label="Email newsletter signup"
                  >
                    <div className="flex-1">
                      <label htmlFor="email-input" className="sr-only">
                        Email address for updates
                      </label>
                      <input
                        id="email-input"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email for updates"
                        className="w-full rounded-xl bg-white/90 dark:bg-gray-800/50 px-4 py-3 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 border border-gray-300/50 dark:border-gray-600/30 focus:border-techbrew-teal/70 dark:focus:border-techbrew-teal/50 transition-all duration-200 shadow-sm"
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
                        style={{
                          boxShadow: "0 8px 24px rgba(122,74,255,0.35)",
                        }}
                      />
                      <span className="relative">
                        {status === "success"
                          ? "You're on the list"
                          : status === "sending"
                            ? "Adding…"
                            : "Keep Me Posted"}
                      </span>
                    </button>
                  </form>
                  <p
                    id="email-disclaimer"
                    className="mt-2 text-xs text-gray-600 dark:text-gray-400 drop-shadow-sm"
                  >
                    By signing up, you agree to receive updates from TechBrew.
                    We respect your privacy.
                  </p>
                </div>

                {(status === "error" || status === "success") && message && (
                  <p
                    className={`mt-3 text-sm ${
                      status === "error"
                        ? "text-red-300 dark:text-red-400"
                        : "text-green-300 dark:text-green-400"
                    }`}
                  >
                    {message}
                  </p>
                )}
              </div>
            </div>

            {/* Right Side - Now Brewing Soon Card */}
            <div className="md:col-span-5">
              <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150">
                <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-gray-200/60 dark:border-gray-600/50 hover:bg-white/90 dark:hover:bg-gray-700/40 transition-all duration-300 shadow-lg">
                  <div className="flex items-center gap-3 text-gray-900 dark:text-gray-200">
                    <div className="w-8 h-8 bg-techbrew-teal/20 dark:bg-techbrew-teal/40 rounded-lg flex items-center justify-center">
                      <Coffee className="h-6 w-6 text-techbrew-teal" />
                    </div>
                    <h3 className="text-lg font-semibold font-poppins">
                      Brewing Soon
                    </h3>
                  </div>
                  <p className="mt-3 text-gray-700 dark:text-gray-300 font-inter drop-shadow-sm">
                    Minimal fluff. Maximum impact. Clean design, powerful
                    workstations, and events worth showing up for.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We're Brewing Section - More Compact */}
      <section
        className="relative py-10 md:py-14 px-4"
        aria-label="Our services"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-gray-900 dark:text-gray-100 mb-8 text-center drop-shadow-lg">
            What We're Brewing
          </h2>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8" role="list">
            {/* Card 1 */}
            <div
              className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-gray-200/60 dark:border-gray-600/50 hover:bg-white/90 dark:hover:bg-gray-700/40 transition-all duration-300 transform hover:scale-105 focus-within:ring-2 focus-within:ring-techbrew-teal"
              role="listitem"
            >
              <div
                className="bg-techbrew-orange/20 dark:bg-techbrew-orange/40 w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-6"
                aria-hidden="true"
              >
                <Coffee className="w-7 h-7 md:w-8 md:h-8 text-techbrew-orange" />
              </div>
              <h3 className="text-lg md:text-xl font-poppins font-bold text-gray-900 dark:text-gray-100 mb-3">
                Specialty Coffee & Snacks
              </h3>
              <p className="text-gray-700 dark:text-gray-300 font-inter text-sm md:text-base">
                Fuel your day with craft coffee, protein shakes, and fresh
                bites.
              </p>
            </div>

            {/* Card 2 */}
            <div
              className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-gray-200/60 dark:border-gray-600/50 hover:bg-white/90 dark:hover:bg-gray-700/40 transition-all duration-300 transform hover:scale-105 focus-within:ring-2 focus-within:ring-techbrew-teal"
              role="listitem"
            >
              <div
                className="bg-techbrew-teal/20 dark:bg-techbrew-teal/40 w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-6"
                aria-hidden="true"
              >
                <Code className="w-7 h-7 md:w-8 md:h-8 text-techbrew-teal" />
              </div>
              <h3 className="text-lg md:text-xl font-poppins font-bold text-gray-900 dark:text-gray-100 mb-3">
                Collaborative Tech Workspace
              </h3>
              <p className="text-gray-700 dark:text-gray-300 font-inter text-sm md:text-base">
                From gaming rigs to solder stations, we've got your creative
                workflow covered.
              </p>
            </div>

            {/* Card 3 */}
            <div
              className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-gray-200/60 dark:border-gray-600/50 hover:bg-white/90 dark:hover:bg-gray-700/40 transition-all duration-300 transform hover:scale-105 focus-within:ring-2 focus-within:ring-techbrew-teal"
              role="listitem"
            >
              <div
                className="bg-techbrew-purple/20 dark:bg-techbrew-purple/40 w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-6"
                aria-hidden="true"
              >
                <Users className="w-7 h-7 md:w-8 md:h-8 text-techbrew-purple" />
              </div>
              <h3 className="text-lg md:text-xl font-poppins font-bold text-gray-900 dark:text-gray-100 mb-3">
                Events & Community
              </h3>
              <p className="text-gray-700 dark:text-gray-300 font-inter text-sm md:text-base">
                Coding nights, game tournaments, and networking meetups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="relative py-10 md:py-14 px-4" aria-label="Our vision">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-gray-900 dark:text-gray-100 drop-shadow-lg">
              Our Vision
            </h2>
            <p className="mt-3 text-gray-700 dark:text-gray-200 font-inter max-w-3xl mx-auto">
              Build Nashville's home for builders and creators—a place where
              caffeine meets community, curiosity meets craft, and ideas turn
              into launches.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-gray-200/60 dark:border-gray-600/50">
              <div className="w-12 h-12 rounded-xl bg-techbrew-purple/20 dark:bg-techbrew-purple/40 flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6 text-techbrew-purple" />
              </div>
              <h3 className="font-poppins font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Spark Innovation
              </h3>
              <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 font-inter">
                Hands-on workshops, hack nights, and access to tools that help
                you ship faster.
              </p>
            </div>
            <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-gray-200/60 dark:border-gray-600/50">
              <div className="w-12 h-12 rounded-xl bg-techbrew-teal/20 dark:bg-techbrew-teal/40 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-techbrew-teal" />
              </div>
              <h3 className="font-poppins font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Safe, Inclusive Space
              </h3>
              <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 font-inter">
                Welcoming environment for all skill levels to learn and grow
                together.
              </p>
            </div>
            <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-gray-200/60 dark:border-gray-600/50">
              <div className="w-12 h-12 rounded-xl bg-techbrew-orange/20 dark:bg-techbrew-orange/40 flex items-center justify-center mb-4">
                <Rocket className="w-6 h-6 text-techbrew-orange" />
              </div>
              <h3 className="font-poppins font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Launch Together
              </h3>
              <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 font-inter">
                Community-led events and collabs that turn projects into
                products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Timeline Section */}
      <section className="relative py-10 md:py-14 px-4" aria-label="Roadmap timeline">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-gray-900 dark:text-gray-100 drop-shadow-lg">
              Roadmap
            </h2>
            <p className="mt-3 text-gray-700 dark:text-gray-200 font-inter max-w-2xl mx-auto">
              A quick look at what's brewing next.
            </p>
          </div>
          <ol className="relative border-l border-gray-300/60 dark:border-gray-700/60 max-w-3xl mx-auto">
            <li className="mb-6 ml-6">
              <span className="absolute -left-4 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-gray-600 text-gray-900 dark:text-white ring-2 dark:ring-4 ring-gray-600 dark:ring-gray-900 text-[10px]">Q3 '25</span>
              <h3 className="font-poppins font-semibold text-gray-900 dark:text-gray-100">Investor Portal</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 font-inter">Private portal live and onboarding early supporters.</p>
            </li>
            <li className="mb-6 ml-6">
              <span className="absolute -left-4 flex h-8 w-8 items-center justify-center rounded-full bg-techbrew-purple text-white ring-2 dark:ring-4 ring-gray-600 dark:ring-gray-900 text-[10px]">Q4 '25</span>
              <h3 className="font-poppins font-semibold text-gray-900 dark:text-gray-100">Location Scouting</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 font-inter">Identify and secure an ideal Nashville space.</p>
            </li>
            <li className="mb-6 ml-6">
              <span className="absolute -left-4 flex h-8 w-8 items-center justify-center rounded-full bg-techbrew-orange text-white ring-2 dark:ring-4 ring-gray-600 dark:ring-gray-900 text-[10px]">Q1 '26</span>
              <h3 className="font-poppins font-semibold text-gray-900 dark:text-gray-100">Buildout & Equipment</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 font-inter">Core cafe buildout, rigs, and workshop stations.</p>
            </li>
            <li className="ml-6">
              <span className="absolute -left-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-600 dark:bg-gray-100 text-white dark:text-gray-900 ring-2 dark:ring-4 ring-gray-600 dark:ring-gray-900 text-[10px]">Q2 '26</span>
              <h3 className="font-poppins font-semibold text-gray-900 dark:text-gray-100">Grand Opening</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 font-inter">Doors open. Lattes steaming. LFG.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* About Section */}
      <section className="relative py-10 md:py-14 px-4" aria-label="About TechBrew">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-gray-200/60 dark:border-gray-600/50">
            <div className="grid gap-6 md:grid-cols-12 md:gap-8 items-start">
              <div className="md:col-span-7">
                <h2 className="text-3xl md:text-4xl font-poppins font-bold text-gray-900 dark:text-gray-100 drop-shadow-lg mb-3">
                  About TechBrew
                </h2>
                <p className="text-gray-700 dark:text-gray-200 font-inter text-base md:text-lg">
                  We're building a cafe for creators, a welcoming third place
                  where you can code, game, learn, and innovate with a community
                  that loves the craft as much as you do.
                </p>
                <ul className="mt-4 space-y-2 text-gray-700 dark:text-gray-300 font-inter text-sm md:text-base list-disc pl-5">
                  <li>Weekly build nights and community events</li>
                  <li>Specialized tools and supportive community</li>
                  <li>Great coffee, better company</li>
                </ul>
              </div>
              <div className="md:col-span-5">
                <div className="bg-gradient-to-br from-techbrew-purple/30 via-techbrew-teal/20 to-techbrew-orange/20 dark:from-techbrew-purple/20 dark:via-techbrew-teal/15 dark:to-techbrew-orange/15 rounded-xl h-40 md:h-48 w-full flex items-center justify-center border border-gray-200/60 dark:border-gray-600/50">
                  <span className="text-gray-800 dark:text-gray-200 font-poppins text-sm">More coming soon…</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investor Section - Near Footer */}
      <section
        className="relative py-8 md:py-10 px-4"
        aria-label="Investor information"
      >
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-gray-200/60 dark:border-gray-600/50">
            <div className="text-center mb-6">
              <h2 className="text-2xl md:text-3xl font-poppins font-bold text-gray-900 dark:text-gray-100 mb-2 drop-shadow-lg">
                Investment Opportunities
              </h2>
              <p className="text-sm md:text-base text-gray-700 dark:text-gray-200 font-inter max-w-2xl mx-auto drop-shadow-md">
                Interested in being part of Nashville's next great tech space?
                We're exploring investment opportunities with qualified
                partners.
              </p>
            </div>

            <div className="text-center mb-2">
              <Link
                to="https://invest.techbrewlab.com"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-techbrew-orange text-techbrew-orange dark:text-techbrew-orange font-inter font-semibold rounded-lg hover:bg-techbrew-orange hover:text-white dark:hover:text-white transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-techbrew-orange focus:ring-offset-2 focus:ring-offset-transparent text-sm md:text-base"
                aria-label="Request access to investor portal"
              >
                Request Investor Access
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
              <div className="text-center mb-4">
              <Link
                to="https://1pager.techbrewlab.com"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-techbrew-orange text-techbrew-orange dark:text-techbrew-orange font-inter font-semibold rounded-lg hover:bg-techbrew-orange hover:text-white dark:hover:text-white transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-techbrew-orange focus:ring-offset-2 focus:ring-offset-transparent text-sm md:text-base"
                aria-label="View our one-pager"
              >
                View One-Pager
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Investment Disclaimer */}
            <div className="bg-techbrew-orange/5 dark:bg-techbrew-orange/20 rounded-xl p-4 border border-techbrew-orange/20 dark:border-techbrew-orange/40">
              <p className="text-xs md:text-sm text-gray-700 dark:text-gray-300 font-inter leading-relaxed text-center drop-shadow-sm">
                <strong className="text-gray-900 dark:text-gray-100">
                  Investment Disclaimer:
                </strong>{" "}
                TechBrew is a privately held startup. The information provided
                on this site is for general informational purposes only and does
                not constitute an offer to sell or a solicitation of an offer to
                buy any securities. Investment opportunities are available only
                to qualified investors through our secure investor portal. All
                investments involve risk, including potential loss of principal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - More Compact */}
      <footer className="relative py-10 md:py-14 px-4" role="contentinfo">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white/80 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-gray-200/60 dark:border-gray-600/50">
            {/* Logo */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-4">
                <img
                  src="https://bsslknboddfiqpqvvktj.supabase.co/storage/v1/object/sign/logo/Logo.webp?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yZjIwODY3NC01ODY2LTQ4ZWMtYjYwZi00ZjM4MDgzZGQyOWYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJsb2dvL0xvZ28ud2VicCIsImlhdCI6MTc1NTAzOTc0OSwiZXhwIjoxNzg2NTc1NzQ5fQ.Qi_JM9MyfdkMaZ2ejFbR7KudqKOkibiiTh65Cbl5Bag"
                  alt="TechBrew logo"
                  className="h-20 w-auto"
                />
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="text-center mb-8">
              <p className="text-gray-700 dark:text-gray-200 font-inter mb-6 text-sm md:text-base drop-shadow-sm">
                Follow us for sneak peeks and behind-the-scenes updates as we
                build Nashville's tech café.
              </p>
              <nav aria-label="Social media links">
                <div className="flex justify-center gap-4 md:gap-6" role="list">
                  <a
                    href="https://www.linkedin.com/company/techbrewcafe"
                    role="listitem"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/60 dark:bg-gray-800/40 backdrop-blur-md w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center border border-gray-300/50 dark:border-gray-600/50 hover:bg-white/80 dark:hover:bg-gray-700/50 transition-all duration-200 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent"
                    aria-label="Follow us on LinkedIn"
                  >
                    <Linkedin className="w-5 h-5 md:w-6 md:h-6 text-gray-700 dark:text-gray-200" />
                  </a>
                  <a
                    href="https://www.youtube.com/channel/UCBCEy5sg1oRHwDWMXMyhyhg"
                    role="listitem"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/60 dark:bg-gray-800/40 backdrop-blur-md w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center border border-gray-300/50 dark:border-gray-600/50 hover:bg-white/80 dark:hover:bg-gray-700/50 transition-all duration-200 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent"
                    aria-label="Follow us on YouTube"
                  >
                    <Youtube className="w-5 h-5 md:w-6 md:h-6 text-gray-700 dark:text-gray-200" />
                  </a>
                  <a
                    href="https://www.instagram.com/techbrewlab"
                    role="listitem"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/60 dark:bg-gray-800/40 backdrop-blur-md w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center border border-gray-300/50 dark:border-gray-600/50 hover:bg-white/80 dark:hover:bg-gray-700/50 transition-all duration-200 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent"
                    aria-label="Follow us on Instagram"
                  >
                    <Instagram className="w-5 h-5 md:w-6 md:h-6 text-gray-700 dark:text-gray-200" />
                  </a>
                  <a
                    href="https://www.tiktok.com/@techbrewlab"
                    role="listitem"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/60 dark:bg-gray-800/40 backdrop-blur-md w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center border border-gray-300/50 dark:border-gray-600/50 hover:bg-white/80 dark:hover:bg-gray-700/50 transition-all duration-200 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent"
                    aria-label="Follow us on TikTok"
                  >
                    <div className="w-5 h-5 md:w-6 md:h-6 text-gray-700 dark:text-gray-200 flex items-center justify-center">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-full h-full"
                      >
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                      </svg>
                    </div>
                  </a>
                </div>
              </nav>
            </div>

            {/* Quick Links */}
            <nav
              aria-label="Footer links"
              className="border-t border-gray-300/50 dark:border-gray-600/50 pt-6"
            >
              <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-6">
                <Link
                  to="/privacy"
                  className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 font-inter transition-colors text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent rounded px-2 py-1 drop-shadow-sm"
                >
                  Privacy Policy
                </Link>
                <Link
                  to="/terms"
                  className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 font-inter transition-colors text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent rounded px-2 py-1"
                >
                  Terms of Service
                </Link>
                <Link
                  to="https://invest.techbrewlab.com"
                  className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 font-inter transition-colors text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-techbrew-teal focus:ring-offset-2 focus:ring-offset-transparent rounded px-2 py-1"
                >
                  Investor Portal
                </Link>
              </div>
            </nav>

            {/* Legal Disclaimer */}
            <div className="text-center text-xs md:text-sm text-gray-600 dark:text-gray-400 font-inter max-w-4xl mx-auto leading-relaxed drop-shadow-sm">
              <p>
                © 2025 TechBrew. All rights reserved. TechBrew is a privately
                held startup based in Nashville, Tennessee.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
