"use client";

import React, { useState, useEffect } from "react";

export default function CTFLandingPage() {
  const [glitchText, setGlitchText] = useState("OSINT");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Event dates
  const eventStartDate = new Date("2024-03-15T09:00:00");
  const eventEndDate = new Date("2024-03-17T18:00:00");

  useEffect(() => {
    // Glitch effect
    const glitchInterval = setInterval(() => {
      const glitchChars = [
        "O",
        "S",
        "I",
        "N",
        "T",
        "0",
        "5",
        "1",
        "N",
        "7",
        "@",
        "#",
        "$",
      ];
      const randomGlitch = Array(5)
        .fill(0)
        .map(() => glitchChars[Math.floor(Math.random() * glitchChars.length)])
        .join("");
      setGlitchText(randomGlitch);
      setTimeout(() => setGlitchText("OSINT"), 100);
    }, 3000);

    // Countdown timer
    const timerInterval = setInterval(() => {
      const now = new Date().getTime();
      const distance = eventStartDate.getTime() - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => {
      clearInterval(glitchInterval);
      clearInterval(timerInterval);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 20,
      y: (e.clientY / window.innerHeight - 0.5) * 20,
    });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="min-h-screen bg-slate-950 text-green-400 font-mono overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Glitch background effect */}
      <div className="fixed inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500 via-transparent to-orange-500 animate-pulse" />
      </div>

      {/* Radial gradient following mouse */}
      <div
        className="fixed inset-0 pointer-events-none transition-all duration-300 ease-out"
        style={{
          background: `radial-gradient(600px at ${50 + mousePos.x}% ${50 + mousePos.y}%, rgba(34, 197, 94, 0.15), transparent 80%)`,
        }}
      />

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="border-b border-green-500/30 bg-black/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-green-400 font-bold tracking-wider">
                  CTF_2024
                </span>
              </div>
              <div className="flex gap-6 text-sm">
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-green-400/70 hover:text-green-400 transition-colors"
                >
                  ABOUT
                </button>
                <button
                  onClick={() => scrollToSection("details")}
                  className="text-green-400/70 hover:text-green-400 transition-colors"
                >
                  DETAILS
                </button>
                <button
                  onClick={() => scrollToSection("faq")}
                  className="text-green-400/70 hover:text-green-400 transition-colors"
                >
                  FAQ
                </button>
                <button
                  onClick={() => scrollToSection("register")}
                  className="text-orange-400 hover:text-orange-300 transition-colors font-bold"
                >
                  REGISTER
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-6 py-20">
          <div className="max-w-6xl mx-auto text-center">
            {/* Glitchy title */}
            <div className="mb-8">
              <h1 className="text-7xl md:text-9xl font-bold mb-4 relative inline-block">
                <span className="relative z-10">{glitchText}</span>
                <span className="absolute inset-0 text-orange-500 opacity-70 blur-sm">
                  {glitchText}
                </span>
                <span
                  className="absolute inset-0 text-green-300 opacity-50"
                  style={{ transform: "translate(2px, 2px)" }}
                >
                  {glitchText}
                </span>
              </h1>
              <div className="text-2xl md:text-4xl text-orange-400 tracking-[0.3em] mb-4">
                CAPTURE THE FLAG
              </div>
              <div className="text-green-500 text-lg tracking-wider">
                THE OSAMA BIN LADEN HUNT
              </div>
            </div>

            {/* Event info */}
            <div className="mb-12">
              <div className="inline-block bg-black/50 border border-green-500/30 px-8 py-4 rounded backdrop-blur-sm">
                <div className="text-green-300 mb-2">ORGANIZED BY</div>
                <div className="text-2xl font-bold text-orange-400">
                  H.V.P.M. COLLEGE OF ENGINEERING
                </div>
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="mb-12">
              <div className="text-green-500 text-sm mb-4 tracking-wider">
                EVENT STARTS IN
              </div>
              <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto">
                {[
                  { label: "DAYS", value: timeLeft.days },
                  { label: "HOURS", value: timeLeft.hours },
                  { label: "MINS", value: timeLeft.minutes },
                  { label: "SECS", value: timeLeft.seconds },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-black border border-green-500/30 p-6 rounded relative overflow-hidden group hover:border-green-500 transition-all"
                  >
                    <div className="absolute -inset-0.5 bg-gradient-to-br from-green-500 to-orange-500 opacity-0 group-hover:opacity-20 blur transition-all" />
                    <div className="relative">
                      <div className="text-4xl md:text-5xl font-bold text-green-400 mb-2">
                        {item.value.toString().padStart(2, "0")}
                      </div>
                      <div className="text-xs text-green-600">{item.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Event dates */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-green-600">START:</span>
                <span className="text-green-400 font-bold">
                  March 15, 2024 | 09:00 AM
                </span>
              </div>
              <span className="text-green-600 hidden md:block">→</span>
              <div className="flex items-center gap-2">
                <span className="text-orange-600">END:</span>
                <span className="text-orange-400 font-bold">
                  March 17, 2024 | 06:00 PM
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection("register")}
                className="group relative px-8 py-4 bg-green-500 text-black font-bold text-lg rounded overflow-hidden hover:bg-green-400 transition-all"
              >
                <span className="relative z-10">REGISTER NOW</span>
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="px-8 py-4 bg-black border border-orange-500 text-orange-400 font-bold text-lg rounded hover:bg-orange-500/10 transition-all"
              >
                LEARN MORE
              </button>
            </div>

            {/* Quick stats */}
            <div className="mt-16 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
              {[
                { label: "DURATION", value: "3 DAYS" },
                { label: "CHALLENGES", value: "25+" },
                { label: "PRIZES", value: "TBA" },
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl font-bold text-orange-400">
                    {stat.value}
                  </div>
                  <div className="text-xs text-green-600 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-6 bg-black/30">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="text-green-500 text-sm mb-2 tracking-wider">
                [SECTION_01]
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-green-400 mb-4">
                WHAT IS A CTF?
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-orange-500 mx-auto" />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* What is CTF */}
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-green-700 rounded opacity-20 group-hover:opacity-40 blur transition-all" />
                <div className="relative bg-black border border-green-500/30 p-8 rounded group-hover:border-green-500 transition-all">
                  <div className="text-green-500 text-sm mb-3 font-bold">
                    └─ DEFINITION
                  </div>
                  <h3 className="text-2xl font-bold text-green-400 mb-4">
                    Capture The Flag
                  </h3>
                  <p className="text-green-300/80 leading-relaxed mb-4">
                    A Capture The Flag (CTF) competition is a cybersecurity
                    challenge where participants solve security-related puzzles
                    to find hidden "flags" — special text strings that prove
                    you've solved the challenge.
                  </p>
                  <p className="text-green-300/80 leading-relaxed">
                    Think of it as a digital treasure hunt where you use your
                    detective skills, technical knowledge, and creativity to
                    uncover secrets hidden across the internet.
                  </p>
                </div>
              </div>

              {/* OSINT Explained */}
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-orange-700 rounded opacity-20 group-hover:opacity-40 blur transition-all" />
                <div className="relative bg-black border border-orange-500/30 p-8 rounded group-hover:border-orange-500 transition-all">
                  <div className="text-orange-500 text-sm mb-3 font-bold">
                    └─ OSINT
                  </div>
                  <h3 className="text-2xl font-bold text-orange-400 mb-4">
                    Open Source Intelligence
                  </h3>
                  <p className="text-orange-300/80 leading-relaxed mb-4">
                    OSINT stands for Open Source Intelligence — the practice of
                    collecting information from publicly available sources. This
                    includes social media, websites, public records, images, and
                    more.
                  </p>
                  <p className="text-orange-300/80 leading-relaxed">
                    You'll learn to analyze digital footprints, extract metadata
                    from files, trace online identities, and piece together
                    clues like a real investigator.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Event Details Section */}
        <section id="details" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="text-orange-500 text-sm mb-2 tracking-wider">
                [SECTION_02]
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-orange-400 mb-4">
                EVENT DETAILS
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-green-500 mx-auto" />
            </div>

            {/* Theme */}
            <div className="mb-12 group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 via-orange-500 to-red-500 rounded opacity-20 group-hover:opacity-40 blur transition-all" />
              <div className="relative bg-black border border-green-500/30 p-10 rounded text-center group-hover:border-orange-500 transition-all">
                <div className="text-green-500 text-sm mb-3 tracking-wider">
                  CHALLENGE THEME
                </div>
                <h3 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-orange-400 mb-4">
                  THE OSAMA BIN LADEN HUNT
                </h3>
                <p className="text-green-300/80 max-w-3xl mx-auto leading-relaxed text-lg">
                  Step into the shoes of intelligence analysts who tracked down
                  one of the world's most wanted individuals. Use OSINT
                  techniques to piece together clues, analyze locations, trace
                  digital breadcrumbs, and understand how real-world
                  intelligence operations work.
                </p>
              </div>
            </div>

            {/* What to expect */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                {
                  title: "Real-World Skills",
                  icon: "🔍",
                  color: "green",
                  description:
                    "Learn practical OSINT techniques used by intelligence agencies, journalists, and security professionals worldwide.",
                },
                {
                  title: "Progressive Difficulty",
                  icon: "📈",
                  color: "orange",
                  description:
                    "Challenges range from beginner-friendly to advanced, ensuring everyone can participate and learn at their own pace.",
                },
                {
                  title: "Hands-On Learning",
                  icon: "💻",
                  color: "green",
                  description:
                    "Interactive challenges that teach you to analyze social media, extract metadata, use web archives, and master geolocation.",
                },
              ].map((item, idx) => (
                <div key={idx} className="group relative">
                  <div
                    className={`absolute -inset-0.5 bg-gradient-to-r ${
                      item.color === "green"
                        ? "from-green-500 to-green-700"
                        : "from-orange-500 to-orange-700"
                    } rounded opacity-20 group-hover:opacity-40 blur transition-all`}
                  />
                  <div
                    className={`relative bg-black border ${
                      item.color === "green"
                        ? "border-green-500/30"
                        : "border-orange-500/30"
                    } p-6 rounded h-full group-hover:border-current transition-all`}
                  >
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <h4
                      className={`text-xl font-bold mb-3 ${
                        item.color === "green"
                          ? "text-green-400"
                          : "text-orange-400"
                      }`}
                    >
                      {item.title}
                    </h4>
                    <p
                      className={`text-sm leading-relaxed ${
                        item.color === "green"
                          ? "text-green-300/80"
                          : "text-orange-300/80"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Challenge categories */}
            <div className="bg-black border border-green-500/30 p-8 rounded">
              <h4 className="text-2xl font-bold text-green-400 mb-6 text-center">
                CHALLENGE CATEGORIES
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    name: "Social Media Tracking",
                    desc: "Find hidden profiles and extract information from social networks",
                  },
                  {
                    name: "Metadata Forensics",
                    desc: "Analyze images and documents to uncover hidden location and device data",
                  },
                  {
                    name: "Web Archives",
                    desc: "Use internet archives to find deleted or modified web content",
                  },
                  {
                    name: "Geolocation",
                    desc: "Identify exact locations from photos using landmarks and contextual clues",
                  },
                ].map((cat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 bg-green-950/20 border border-green-500/20 rounded hover:border-green-500/50 transition-all"
                  >
                    <span className="text-green-500 text-xl">▸</span>
                    <div>
                      <div className="text-green-400 font-bold mb-1">
                        {cat.name}
                      </div>
                      <div className="text-green-300/70 text-sm">
                        {cat.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20 px-6 bg-black/30">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="text-green-500 text-sm mb-2 tracking-wider">
                [SECTION_03]
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-green-400 mb-4">
                FREQUENTLY ASKED QUESTIONS
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-orange-500 mx-auto" />
            </div>

            <div className="space-y-6">
              {[
                {
                  q: "Who can participate in this CTF?",
                  a: "Anyone! Whether you're a complete beginner who has never heard of OSINT or an experienced researcher, this event is designed for all skill levels. We have challenges ranging from easy to advanced, so everyone can learn and compete. Students, professionals, and curious minds are all welcome.",
                },
                {
                  q: "Do I need prior experience in cybersecurity?",
                  a: "Not at all! This CTF is beginner-friendly. We'll provide resources and hints to help you get started. All you need is curiosity, basic internet navigation skills, and a willingness to learn. Many participants discover their passion for cybersecurity through events like this.",
                },
                {
                  q: "What do I need to participate?",
                  a: "Just a computer with internet access and a web browser. All challenges will be accessible through our online platform. No special software installation is required. We recommend using a notebook to keep track of your findings and thought process.",
                },
                {
                  q: "Can I participate as a team or individual?",
                  a: "Both! You can register as an individual or form a team of up to 4 members. Team collaboration often leads to better learning outcomes, but solo participation is equally rewarding if you prefer to work independently.",
                },
              ].map((faq, idx) => (
                <div key={idx} className="group relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-orange-500 rounded opacity-0 group-hover:opacity-20 blur transition-all" />
                  <div className="relative bg-black border border-green-500/30 p-6 rounded group-hover:border-green-500 transition-all">
                    <h4 className="text-lg font-bold text-orange-400 mb-3">
                      {faq.q}
                    </h4>
                    <p className="text-green-300/80 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Registration Section */}
        <section id="register" className="py-20 px-6">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <div className="text-orange-500 text-sm mb-2 tracking-wider">
                [SECTION_04]
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-orange-400 mb-4">
                REGISTER NOW
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-green-500 mx-auto mb-6" />
              <p className="text-green-300/80 text-lg">
                Secure your spot in the most exciting OSINT challenge of the
                year
              </p>
            </div>

            <div className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 via-orange-500 to-green-500 rounded opacity-30 group-hover:opacity-50 blur transition-all" />
              <div className="relative bg-black border border-green-500/30 p-8 rounded">
                <form className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-green-400 text-sm mb-2">
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full bg-slate-950 border border-green-500/50 text-green-400 px-4 py-3 rounded focus:outline-none focus:border-green-500 placeholder-green-900"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-green-400 text-sm mb-2">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full bg-slate-950 border border-green-500/50 text-green-400 px-4 py-3 rounded focus:outline-none focus:border-green-500 placeholder-green-900"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-green-400 text-sm mb-2">
                      PHONE NUMBER *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 XXXXXXXXXX"
                      className="w-full bg-slate-950 border border-green-500/50 text-green-400 px-4 py-3 rounded focus:outline-none focus:border-green-500 placeholder-green-900"
                    />
                  </div>

                  {/* College/Organization */}
                  <div>
                    <label className="block text-green-400 text-sm mb-2">
                      COLLEGE / ORGANIZATION
                    </label>
                    <input
                      type="text"
                      placeholder="Your institution name"
                      className="w-full bg-slate-950 border border-green-500/50 text-green-400 px-4 py-3 rounded focus:outline-none focus:border-green-500 placeholder-green-900"
                    />
                  </div>

                  {/* Experience Level */}
                  <div>
                    <label className="block text-green-400 text-sm mb-2">
                      EXPERIENCE LEVEL *
                    </label>
                    <select
                      required
                      className="w-full bg-slate-950 border border-green-500/50 text-green-400 px-4 py-3 rounded focus:outline-none focus:border-green-500"
                    >
                      <option value="">Select your level</option>
                      <option value="beginner">
                        Beginner - Never done CTF before
                      </option>
                      <option value="intermediate">
                        Intermediate - Some CTF experience
                      </option>
                      <option value="advanced">
                        Advanced - Regular CTF participant
                      </option>
                    </select>
                  </div>

                  {/* Team Type */}
                  <div>
                    <label className="block text-green-400 text-sm mb-2">
                      PARTICIPATION TYPE *
                    </label>
                    <select
                      required
                      className="w-full bg-slate-950 border border-green-500/50 text-green-400 px-4 py-3 rounded focus:outline-none focus:border-green-500"
                    >
                      <option value="">Select participation type</option>
                      <option value="individual">Individual</option>
                      <option value="team">Team (2-4 members)</option>
                    </select>
                  </div>

                  {/* Team Name (conditional) */}
                  <div>
                    <label className="block text-orange-400 text-sm mb-2">
                      TEAM NAME (if applicable)
                    </label>
                    <input
                      type="text"
                      placeholder="Your team name"
                      className="w-full bg-slate-950 border border-orange-500/50 text-orange-400 px-4 py-3 rounded focus:outline-none focus:border-orange-500 placeholder-orange-900"
                    />
                  </div>

                  {/* Terms */}
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      required
                      className="mt-1 w-4 h-4 accent-green-500"
                      id="terms"
                    />
                    <label
                      htmlFor="terms"
                      className="text-green-300/80 text-sm"
                    >
                      I agree to the event terms and conditions and understand
                      that this is an educational competition focused on legal
                      OSINT techniques.
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-500 to-orange-500 hover:from-green-400 hover:to-orange-400 text-black font-bold py-4 rounded text-lg transition-all transform hover:scale-105"
                  >
                    REGISTER FOR CTF 2024
                  </button>

                  <p className="text-center text-green-600 text-xs mt-4">
                    * Required fields | Registration closes on March 14, 2024
                  </p>
                </form>
              </div>
            </div>

            {/* Contact info */}
            <div className="mt-12 text-center">
              <div className="text-green-500 text-sm mb-4">NEED HELP?</div>
              <div className="space-y-2 text-green-300/80">
                <div>📧 Email: ctf@hvpm.edu.in</div>
                <div>📱 Phone: +91 XXXXXXXXXX</div>
                <div>🏛️ H.V.P.M. College of Engineering</div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-green-500/30 bg-black/50 py-8 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-green-600 text-sm">
                © 2024 H.V.P.M. College of Engineering. All rights reserved.
              </div>
              <div className="flex items-center gap-6 text-sm">
                <a
                  href="#"
                  className="text-green-400 hover:text-orange-400 transition-colors"
                >
                  CODE OF CONDUCT
                </a>
                <a
                  href="#"
                  className="text-green-400 hover:text-orange-400 transition-colors"
                >
                  RULES
                </a>
                <a
                  href="#"
                  className="text-green-400 hover:text-orange-400 transition-colors"
                >
                  CONTACT
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
