import { Eye, MessageCircleMore, Target } from 'lucide-react';
import Reveal from '@/components/Reveal';

const PILLARS = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To make international trade more accessible through customer-focused export and logistics solutions.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'To develop lasting relationships with businesses across international markets and become a recognised partner in trade and logistics.',
  },
  {
    icon: MessageCircleMore,
    title: 'Our Approach',
    text: 'Understanding requirements, coordinating suitable solutions and maintaining transparent communication.',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="section-shell">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-navy-900 p-6 shadow-2xl sm:p-8">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/15 blur-2xl" aria-hidden="true" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-500">Eximity Logistics</p>
                <h3 className="mt-4 text-3xl font-extrabold leading-tight text-white">Bridging businesses through trade &amp; logistics.</h3>
                <div className="mt-10 space-y-5">
                  {[
                    { label: 'Product sourcing', value: 'India' },
                    { label: 'Market reach', value: 'International' },
                    { label: 'Business focus', value: 'Coordination' },
                  ].map((item, index) => (
                    <div key={item.label} className="flex items-center gap-4">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-sm font-extrabold text-white">0{index + 1}</span>
                      <div className="flex-1 border-b border-white/10 pb-3">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-navy-200">{item.label}</span>
                        <span className="mt-1 block text-sm font-bold text-white">{item.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-10 border-t border-white/10 pt-6">
                  <p className="text-sm leading-relaxed text-navy-100">A clear point of contact for buyers exploring Indian products and businesses seeking coordinated trade support.</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">About Eximity Logistics</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Bridging Businesses Through Trade &amp; Logistics.</h2>
              <p className="mt-5 leading-relaxed text-navy-600">Eximity Logistics is an international trade and logistics solutions company focused on connecting businesses with opportunities across global markets.</p>
              <p className="mt-4 leading-relaxed text-navy-600">Our business combines product sourcing and export coordination with logistics and freight support. We aim to simplify international trade by helping customers understand their requirements, explore suitable solutions and coordinate relevant shipment arrangements.</p>
              <p className="mt-4 leading-relaxed text-navy-600">Whether you are an international buyer exploring products from India or a business seeking logistics assistance, we aim to provide a clear and organised point of contact throughout your enquiry.</p>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {PILLARS.map(({ icon: Icon, title, text }, index) => (
                <Reveal key={title} delay={index * 90}>
                  <div className="group h-full rounded-xl border border-navy-100 bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-navy-900/5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white"><Icon className="h-5 w-5" /></span>
                    <h3 className="mt-4 text-base font-bold text-navy-900">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-600">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
