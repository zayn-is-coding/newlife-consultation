"use client";

import Button from "../components/Button";
import FaqAccordion from "../components/FaqAccordion";
import { pricingFaqs } from "@/lib/faqs";
import Magnetic from "../components/Magnetic";

export default function Pricing() {
  return (
    <div className="flex flex-col">
      {/* 1. Page Header */}
      <section className="relative py-24 px-4 hero-gradient bg-linear-to-br from-primary via-primary-dark to-primary text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="inline-block px-4 py-2 bg-white/10 rounded-full font-body text-sm font-medium mb-6 backdrop-blur-sm border border-white/20 animate-slide-up">
            Coming Soon
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 animate-slide-up-delay">Service Tiers & Pricing</h1>
          <p className="font-body text-xl text-blue-100 max-w-2xl mx-auto animate-slide-up-delay-2">
            We&apos;re building new service tiers designed to meet you where you are. Stay tuned.
          </p>
        </div>
      </section>

      {/* 2. Coming Soon Tiers */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Tier 1 - DIY E-Book */}
            <div className="bg-muted rounded-2xl p-8 sm:p-10 text-center flex flex-col relative border border-gray-200 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)]">
              <div className="absolute top-4 right-4 bg-gray-200 text-gray-600 px-3 py-1 text-xs rounded-full font-semibold font-body">
                Coming Soon
              </div>
              <h3 className="font-display font-semibold text-xl mb-2 text-primary">Do-It-Yourself E-Book</h3>
              <p className="font-body text-muted-foreground mb-4">Self-guided credit education</p>
              <div className="font-display text-5xl font-bold mb-6 text-secondary">TBD</div>
              <ul className="font-body space-y-3 mb-8 text-left flex-1">
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Step-by-step credit repair guide</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Dispute letter templates</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Credit score factor breakdown</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>FCRA rights overview</span>
                </li>
              </ul>
              <Button href="/contact" variant="outline" fullWidth disabled>Notify Me</Button>
            </div>

            {/* Tier 2 - 30 Day Rebate */}
            <div className="bg-muted rounded-2xl p-8 sm:p-10 text-center flex flex-col relative border border-gray-200 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)]">
              <div className="absolute top-4 right-4 bg-gray-200 text-gray-600 px-3 py-1 text-xs rounded-full font-semibold font-body">
                Coming Soon
              </div>
              <h3 className="font-display font-semibold text-xl mb-2 text-primary">30-Day Rebate Program</h3>
              <p className="font-body text-muted-foreground mb-4">Try it risk-free for 30 days</p>
              <div className="font-display text-5xl font-bold mb-6 text-secondary">TBD</div>
              <ul className="font-body space-y-3 mb-8 text-left flex-1">
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>30-day money-back guarantee</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Full credit report review</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Personalized action plan</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Guided dispute process</span>
                </li>
              </ul>
              <Button href="/contact" variant="outline" fullWidth disabled>Notify Me</Button>
            </div>

            {/* Tier 3 - 1-on-1 Mentorship */}
            <div className="bg-muted rounded-2xl p-8 sm:p-10 text-center flex flex-col relative border border-gray-200 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)]">
              <div className="absolute top-4 right-4 bg-gray-200 text-gray-600 px-3 py-1 text-xs rounded-full font-semibold font-body">
                Coming Soon
              </div>
              <h3 className="font-display font-semibold text-xl mb-2 text-primary">1-on-1 Mentorship</h3>
              <p className="font-body text-muted-foreground mb-4">Ongoing credit mentoring</p>
              <div className="font-display text-5xl font-bold mb-6 text-secondary">TBD</div>
              <ul className="font-body space-y-3 mb-8 text-left flex-1">
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Dedicated credit mentor</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Weekly check-in sessions</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Dispute guidance & education</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Long-term credit strategy</span>
                </li>
              </ul>
              <Button href="/contact" variant="outline" fullWidth disabled>Notify Me</Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Current CTA */}
      <section className="py-24 sm:py-28 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Ready to Get Started Now?
          </h2>
          <p className="font-body text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
            While our new tiers are being finalized, schedule a consultation to discuss your credit situation. We&apos;ll provide a personalized assessment and breakdown of next steps.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Magnetic>
              <Button href="/contact" variant="primary" size="lg">Schedule Consultation</Button>
            </Magnetic>
            <Magnetic>
              <Button href="/services" variant="outline" size="lg">View Services</Button>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* 4. FAQ Accordion */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="font-body text-muted-foreground text-center max-w-2xl mx-auto mb-14">
            Everything you need to know before getting started.
          </p>
          <FaqAccordion items={pricingFaqs} />
        </div>
      </section>

      {/* 5. CTA Band */}
      <section className="py-20 px-4 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            Start Your Credit Journey Today
          </h2>
          <p className="font-body text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Book a consultation and let&apos;s build a plan for your financial future.
          </p>
          <Magnetic>
            <Button href="/contact" variant="white" size="lg">
              Schedule Consultation
            </Button>
          </Magnetic>
        </div>
      </section>
    </div>
  );
}
