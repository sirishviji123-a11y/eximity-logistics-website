import { Clock, Tag, Satellite, Users, ShieldCheck, Headset } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from '@/components/Reveal';

interface Reason {
  icon: LucideIcon;
  title: string;
  description: string;
}

const REASONS: Reason[] = [
  { icon: Clock, title: 'On-Time Deliveries', description: '98.6% on-time performance backed by proactive exception management around the clock.' },
  { icon: Tag, title: 'Competitive Pricing', description: 'Transparent quotes and carrier volume discounts passed directly to your business.' },
  { icon: Satellite, title: 'Real-Time Visibility', description: 'Live GPS tracking, milestone alerts, and electronic proof of delivery on every shipment.' },
  { icon: Users, title: 'Experienced Logistics Team', description: 'Dedicated specialists averaging 12+ years in freight, customs, and supply chain roles.' },
  { icon: ShieldCheck, title: 'Secure Cargo Handling', description: 'Sealed, insured, and monitored handling with full compliance at every handover point.' },
  { icon: Headset, title: 'Customer Support', description: '24/7 human support by phone, email, and chat — no ticket queues, no scripts.' },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-navy-900 py-20 lg:py-28">
      <div className="absolute -left-32 top-1/3 h-[400px] w-[400px] rounded-full bg-brand-500/10 blur-3xl" aria-hidden="true" />
      <div className="section-shell relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-500">Why Choose Us</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            The Partner Businesses Count On
          </h2>
          <p className="mt-4 leading-relaxed text-navy-100">
            Thousands of companies trust us with their freight because we deliver what matters: predictability, visibility,
            and people who pick up the phone.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map(({ icon: Icon, title, description }, i) => (
            <Reveal key={title} delay={(i % 3) * 80}>
              <article className="group h-full rounded-xl border border-white/10 bg-white/[0.05] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/50 hover:bg-white/[0.08]">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-brand-500 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-100">{description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
