import { ShoppingCart, Factory, Store, Car, Pill, UtensilsCrossed, HardHat } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from '@/components/Reveal';

interface Industry {
  icon: LucideIcon;
  name: string;
  description: string;
}

const INDUSTRIES: Industry[] = [
  { icon: ShoppingCart, name: 'E-commerce', description: 'Fulfilment, returns, and high-volume parcel networks for online retailers.' },
  { icon: Factory, name: 'Manufacturing', description: 'Inbound parts, line-side delivery, and finished-goods distribution on strict schedules.' },
  { icon: Store, name: 'Retail', description: 'Store replenishment and omnichannel distribution timed to trading hours and seasons.' },
  { icon: Car, name: 'Automotive', description: 'Sequenced components and time-critical spare parts across global supply chains.' },
  { icon: Pill, name: 'Pharmaceuticals', description: 'Temperature-controlled, GDP-compliant transport with full cold-chain visibility.' },
  { icon: UtensilsCrossed, name: 'Food & Beverage', description: 'Chilled and frozen logistics that protect freshness from facility to shelf.' },
  { icon: HardHat, name: 'Construction', description: 'Heavy, out-of-gauge, and just-in-time site deliveries, including crane-offload.' },
];

export default function Industries() {
  return (
    <section id="industries" className="bg-white py-20 lg:py-28">
      <div className="section-shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Industries We Serve</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Tailored Solutions for Every Sector
          </h2>
          <p className="mt-4 leading-relaxed text-navy-600">
            Different industries demand different logistics. We build compliant, cost-effective programs around the specific
            requirements of your market.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map(({ icon: Icon, name, description }, i) => (
            <Reveal key={name} delay={(i % 3) * 80}>
              <article className="group relative h-full overflow-hidden rounded-xl border border-navy-100 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/10">
                <span
                  className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand-500/10 transition-transform duration-500 group-hover:scale-[2.2]"
                  aria-hidden="true"
                />
                <div className="relative">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-brand-600 shadow-sm ring-1 ring-navy-100 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white group-hover:ring-brand-500">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy-900">{name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{description}</p>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={160}>
            <div className="flex h-full flex-col justify-center rounded-xl bg-navy-900 p-6 text-center">
              <p className="text-lg font-bold text-white">Don&apos;t see your industry?</p>
              <p className="mt-2 text-sm leading-relaxed text-navy-100">
                Our specialists design custom logistics programs for businesses of every kind.
              </p>
              <a
                href="#quote"
                className="mt-5 inline-flex justify-center rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-600"
              >
                Talk to an Expert
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
