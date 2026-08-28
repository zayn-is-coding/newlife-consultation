"use client";

import Button from "../components/Button";
import Parallax from "../components/Parallax";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    id: "credit-analysis",
    title: "Credit File Analysis",
    desc: "Know exactly where your credit stands and what to fix first. We pull all three reports and give you a clear roadmap.",
    features: ["Full tri-bureau credit report review", "Score factor breakdown", "Identification of all negative items", "Personalized action plan", "30-minute walkthrough consultation"],
    icon: "/svgs/Work Collaboration 2.svg",
    color: "--secondary",
  },
  {
    id: "credit-repair",
    title: "Dispute Guidance & Education",
    desc: "Learn how to dispute errors on your credit report. We guide you through the process with compliance at the forefront.",
    features: ["Understanding dispute processes", "Direct communication with all three bureaus", "Creditor negotiations and goodwill adjustments", "Monthly progress tracking", "FCRA-compliant approach", "Education on your rights"],
    icon: "/svgs/Approval 4.svg",
    color: "--accent",
  },
  {
    id: "debt-management",
    title: "Credit Profile Optimization",
    desc: "Strategic approach to improving your credit profile over time. Build sustainable credit habits that last.",
    features: ["Complete credit profile review", "Strategic credit building plan", "Payment history optimization", "Credit utilization guidance", "Long-term credit strategy", "Ongoing mentorship support"],
    icon: "/svgs/manager-desk.svg",
    color: "--warning",
  },
  {
    id: "consulting",
    title: "Credit Mentoring",
    desc: "Get answers to any credit question from experienced professionals. We take a mentor approach, not a sales approach.",
    features: ["One-on-one mentoring sessions (in-person or virtual)", "Mortgage readiness assessment", "Business credit building guidance", "Post-setback rebuilding strategies", "Personalized credit education", "Priority scheduling"],
    icon: "/svgs/Consult Experts.svg",
    color: "--danger",
  },
];

export default function Services() {
  return (
    <div className="flex flex-col">
      {/* 1. Hero */}
      <section className="relative py-20 sm:py-24 md:py-28 px-4 bg-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-primary/10 rounded-full font-body text-sm font-medium mb-6 text-primary">
                What We Offer
              </span>
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-[0.95] text-foreground">
                Credit Consulting That<br />
                <span className="text-primary">Delivers Results</span>
              </h1>
              <p className="font-body text-lg text-gray-600 mb-8 max-w-lg">
                Everything you need to understand your credit, dispute errors, and build a stronger financial future.
              </p>
              <Button className="max-sm:w-full" href="#credit-analysis" variant="primary" size="lg">Explore Services</Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden aspect-3/4 bg-gray-100">
                <Image src="/images/Screenshot_20260501_164240_Drive.jpg" alt="Credit report analysis" className="w-full h-full object-cover" width={500} height={500} />
              </div>
              <div className="flex flex-col gap-4">
                <div className="rounded-2xl bg-primary/5 p-6 flex flex-col justify-center aspect-square">
                  <p className="font-body text-sm text-gray-500 mb-1">Guidance</p>
                  <p className="font-display text-3xl font-bold text-foreground">Education</p>
                  <p className="font-body text-sm text-gray-400 mt-1">First Approach</p>
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square bg-gray-100">
                  <Image src="/images/Screenshot_20260503_114031_Telegram.jpg" alt="Client results" className="w-full h-full object-cover" width={500} height={500} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Services */}
      <section id="services" className="py-24 sm:py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Every Service We Offer, Explained Simply
            </h2>
            <p className="font-body text-lg text-gray-500 max-w-xl">
              Comprehensive credit consulting. Every service is built around your situation.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                id={service.id}
                className="group p-8 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:border-gray-200 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] transition-all duration-300"
              >
                <div className="mb-5">
                  <Image src={service.icon} alt="" className="w-28 h-28" width={112} height={112} />
                </div>
                <h3 className="font-display font-semibold text-xl mb-3 text-foreground">{service.title}</h3>
                <p className="font-body text-gray-500 text-sm leading-relaxed mb-6">{service.desc}</p>
                <ul className="space-y-2 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <svg className="w-4 h-4 mt-0.5 shrink-0" style={{ color: `var(${service.color})` }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="font-body text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href={`/contact?plan=${service.id}`} className="inline-flex items-center gap-2 font-body text-sm font-semibold transition-all duration-300 group-hover:gap-3" style={{ color: `var(${service.color})` }}>
                  Get Started
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How It Works */}
      <section className="py-24 sm:py-32 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-foreground">
              How It Works
            </h2>
            <p className="font-body text-lg text-gray-500 max-w-xl">
              Four steps to a better credit score.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Schedule Consultation", desc: "We discuss your situation, goals, and what's holding you back.", color: "--primary" },
              { step: "02", title: "Credit Analysis", desc: "We review all three reports, find every issue, and map out opportunities.", color: "--secondary" },
              { step: "03", title: "Custom Plan", desc: "A strategy built around your timeline, budget, and goals.", color: "--accent" },
              { step: "04", title: "See Results", desc: "Your score starts improving as we guide you through the process.", color: "--success" },
            ].map((item) => (
              <div key={item.step} className="bg-white p-8 rounded-2xl border border-gray-100">
                <span className="font-display text-5xl font-bold" style={{ color: `color-mix(in srgb, var(${item.color}) 15%, transparent)` }}>{item.step}</span>
                <h3 className="font-display font-semibold text-lg mt-4 mb-2 text-foreground">{item.title}</h3>
                <p className="font-body text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Real Results */}
      <section className="py-24 sm:py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Real Results
            </h2>
            <p className="font-body text-lg text-gray-500 max-w-xl">
              Actual credit reports and score improvements from people we&apos;ve worked with.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { image: "/images/IMG_20260627_184529_209.jpg", stat: "Score Improvement", desc: "Equifax score jumped significantly after dispute process" },
              { image: "/images/IMG_20260627_184524_507.jpg", stat: "Items Deleted", desc: "Negative items cleared in a single round" },
              { image: "/images/Screenshot_20260503_114017_Telegram.jpg", stat: "All Three Bureaus", desc: "All three reports improved with guided disputes" },
            ].map((result, i) => (
              <div key={i} className="group">
                <div className="rounded-2xl overflow-hidden mb-4 aspect-4/3 bg-gray-100">
                  <Image src={result.image} alt="Client result" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" width={500} height={500} />
                </div>
                <p className="font-display text-xl font-bold text-foreground mb-1">{result.stat}</p>
                <p className="font-body text-sm text-gray-500">{result.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-24 sm:py-32 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Why Choose New Life Consulting
            </h2>
            <p className="font-body text-lg text-gray-500 max-w-xl">
              Plenty of credit companies out there. Here&apos;s why people pick us.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Mentor Approach", desc: "We educate first, sell second. Our goal is to empower you with knowledge.", color: "--primary" },
              { title: "Transparent Process", desc: "Monthly reports, direct access, zero surprises. You always know what's happening.", color: "--secondary" },
              { title: "Compliance Focused", desc: "Fully compliant with FCRA and federal law. Your rights are protected, always.", color: "--success" },
              { title: "Personalized Service", desc: "No cookie-cutter plans. Every strategy is built around your unique situation.", color: "--accent" },
              { title: "Nationwide Service", desc: "Serving clients across all 50 states. Virtual and phone consultations available.", color: "--warning" },
              { title: "Long-Term Focus", desc: "We don't just fix your credit and disappear. We help you maintain it for life.", color: "--danger" },
            ].map((item) => (
              <div key={item.title} className="bg-white p-8 rounded-2xl border border-gray-100">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `color-mix(in srgb, var(${item.color}) 12%, transparent)` }}>
                  <svg className="w-5 h-5" style={{ color: `var(${item.color})` }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display font-semibold text-lg mb-2 text-foreground">{item.title}</h3>
                <p className="font-body text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Large Image Break */}
      <section className="relative py-32 sm:py-40 px-4 min-h-screen flex items-center justify-start overflow-hidden">
        <div className="absolute inset-0 flex flex-col">
          <Parallax intensity={-500} className="flex-1">
            <Image 
              src="/images/services/helena-lopes-PGnqT0rXWLs-unsplash.jpg" 
              alt="" 
              width={1920} 
              height={1080} 
              className="w-full min-h-auto sm:h-[120%] h-[150%] object-cover" 
            />
          </Parallax>
          <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-black/30" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Every Month You Wait<br />Costs You Real Money
            </h2>
            <p className="font-body text-white/80 text-lg mb-8 max-w-lg">
              Every month you wait is another month of high interest rates, denied applications, and missed opportunities. Let&apos;s change that today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/contact" className="max-sm:w-full" variant="primary">
                Schedule Consultation
              </Button>
              <Button href="/about" className="max-sm:w-full" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA */}
      <section className="py-24 sm:py-32 px-4 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary/10 rounded-full blur-2xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Let&apos;s Transform Your Credit
          </h2>
          <p className="font-body text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Start with a consultation. We&apos;ll review your credit situation and outline clear next steps.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="white" size="lg">Schedule Consultation</Button>
            <Button href="/about" variant="outline" size="lg">Learn More</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
