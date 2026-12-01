import { Anchor, Boxes, ClipboardCheck, FileCheck2, Plane, Route, Ship, Truck, Warehouse } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from '@/components/Reveal';

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

const SERVICES: Service[] = [
  { icon: Ship, title: 'International Sea Freight', description: 'Coordinate ocean freight options for agreed routes, cargo types and shipment schedules.' },
  { icon: Plane, title: 'International Air Freight', description: 'Discuss time-sensitive air freight arrangements for urgent or high-value cargo movements.' },
  { icon: Truck, title: 'Road Transportation Coordination', description: 'Connect inland pickup and delivery requirements with suitable transportation arrangements.' },
  { icon: Route, title: 'Import Assistance', description: 'Support import-related enquiries, coordination points and documentation requirements.' },
  { icon: Anchor, title: 'Export Logistics Coordination', description: 'Coordinate agreed export preparation, handover and international shipping arrangements.' },
  { icon: Boxes, title: 'Cargo Handling Coordination', description: 'Discuss loading, packing, handling and handover needs based on cargo characteristics.' },
  { icon: FileCheck2, title: 'Customs Documentation Assistance', description: 'Help customers understand and coordinate relevant documentation requirements.' },
  { icon: ClipboardCheck, title: 'Shipment Planning', description: 'Review origin, destination, cargo and timing to discuss suitable logistics pathways.' },
  { icon: Warehouse, title: 'Supply Chain Support', description: 'Explore practical coordination support across sourcing, shipment planning and delivery needs.' },
];

export default function Services() {
  return (
    <section id="logistics-services" className="bg-surface py-20 lg:py-28">
      <div className="section-shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Logistics &amp; Freight Services</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Logistics Solutions Designed Around Your Requirements.</h2>
          <p className="mt-4 leading-relaxed text-navy-600">We arrange and coordinate services based on shipment requirements, routes, cargo type, service-provider availability and applicable regulations. We do not claim ownership of ships, aircraft, trucks or warehouses.</p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={(index % 3) * 70}>
              <article className="group flex h-full flex-col rounded-xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-xl hover:shadow-navy-900/10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-brand-500 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">{description}</p>
                <a href="#enquiries" className="mt-5 inline-flex w-fit items-center rounded-lg bg-brand-500/10 px-3.5 py-2 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-500 hover:text-white">Discuss this service</a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
