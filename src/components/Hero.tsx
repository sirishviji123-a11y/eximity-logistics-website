import { ArrowRight, Boxes, Globe2, Handshake, Ship, Sparkles, Workflow } from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy-900">
      <div className="absolute inset-0 bg-hero-grid" aria-hidden="true">
        <svg className="absolute inset-0 h-full w-full opacity-[0.07]" aria-hidden="true">
          <defs>
            <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>
      <div className="absolute -right-28 -top-20 h-[460px] w-[460px] rounded-full bg-brand-500/20 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-36 -left-20 h-[420px] w-[420px] rounded-full bg-brand-500/10 blur-3xl" aria-hidden="true" />

      <div className="section-shell relative grid gap-14 py-20 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:py-28">
        <div className="animate-fade-in-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-400">
            <Globe2 className="h-3.5 w-3.5" />
            India to global markets
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl xl:text-6xl">
            Connecting Indian Businesses to <span className="text-brand-500">Global Markets.</span>
          </h1>
          <p className="mt-5 text-xl font-bold text-white sm:text-2xl">Your Gateway to International Trade &amp; Logistics.</p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-100">
            From product sourcing and export coordination to international freight solutions, Eximity Logistics supports businesses in navigating global trade with clarity, coordination and confidence.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#export-solutions" className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600">
              Explore Our Solutions <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#enquiries" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-500/10 hover:text-brand-400">
              Start a Business Enquiry <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="animate-fade-in-up lg:justify-self-end" style={{ animationDelay: '150ms' }}>
          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl border border-brand-500/25" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.07] p-6 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Trade route</p>
                  <p className="mt-1 text-xl font-extrabold text-white">India <span className="text-brand-500">→</span> The World</p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500/15 text-brand-500"><Globe2 className="h-5 w-5" /></span>
              </div>
              <svg viewBox="0 0 480 250" className="mt-5 w-full" role="img" aria-label="Illustrated international trade route from India to global markets">
                <defs>
                  <linearGradient id="route-line" x1="0" x2="1"><stop offset="0" stopColor="#FF9A23" /><stop offset="1" stopColor="#FFB25C" stopOpacity="0.25" /></linearGradient>
                </defs>
                <path d="M38 168 C118 80 190 120 240 108 S358 47 440 62" fill="none" stroke="url(#route-line)" strokeWidth="3" strokeDasharray="8 8" />
                <circle cx="38" cy="168" r="10" fill="#FF9A23" />
                <circle cx="440" cy="62" r="10" fill="#FF9A23" />
                <circle cx="38" cy="168" r="18" fill="none" stroke="#FF9A23" strokeOpacity="0.35" />
                <circle cx="440" cy="62" r="18" fill="none" stroke="#FF9A23" strokeOpacity="0.35" />
                <path d="M58 212 H430" stroke="#415682" strokeWidth="1" strokeDasharray="4 8" />
                <path d="M92 200 h82 l12 12 h-106z M114 200 v-24 h16 v24 M140 200 v-32 h16 v32 M166 200 v-18 h16 v18" fill="#FF9A23" opacity="0.85" />
                <path d="M312 195 h76 l17 17 h-93z M328 195 v-23 h38 v23 M372 195 v-31 h18 v31" fill="#415682" />
                <path d="M344 173 h13 l-7 -12 h-6z" fill="#FF9A23" />
                <text x="24" y="202" fill="#DCE3EC" fontSize="12" fontWeight="700">INDIA</text>
                <text x="397" y="43" fill="#DCE3EC" fontSize="12" fontWeight="700">GLOBAL</text>
              </svg>
              <div className="mt-2 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                {[
                  { icon: Boxes, label: 'Source' },
                  { icon: Workflow, label: 'Coordinate' },
                  { icon: Ship, label: 'Connect' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-2 text-center">
                    <Icon className="h-5 w-5 text-brand-500" />
                    <span className="text-xs font-semibold text-navy-100">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 py-10">
        <div className="section-shell grid gap-4 lg:grid-cols-2">
          <Reveal>
            <a href="#export-solutions" className="group flex h-full items-start gap-5 rounded-2xl border border-brand-500/35 bg-brand-500/[0.08] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-500/[0.14]">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white"><Handshake className="h-6 w-6" /></span>
              <span>
                <span className="block text-lg font-extrabold text-white">Export &amp; Product Sourcing</span>
                <span className="mt-1.5 block text-sm leading-relaxed text-navy-100">Looking to source products from India? Connect with us to discuss your product requirements, sourcing preferences and international supply needs.</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-400">Explore Export Solutions <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </span>
            </a>
          </Reveal>
          <Reveal delay={100}>
            <a href="#logistics-services" className="group flex h-full items-start gap-5 rounded-2xl border border-white/15 bg-white/[0.06] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:bg-white/[0.1]">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-500"><Ship className="h-6 w-6" /></span>
              <span>
                <span className="block text-lg font-extrabold text-white">Logistics &amp; Freight</span>
                <span className="mt-1.5 block text-sm leading-relaxed text-navy-100">Looking for international shipping and logistics support? Discuss your transportation, documentation and shipment coordination requirements with our team.</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-400">Explore Logistics Services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
