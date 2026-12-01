import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Track Shipment', href: '#tracking' },
  { label: 'Contact Us', href: '#contact' },
];

const SERVICES = [
  'Road Transportation',
  'Air Freight',
  'Sea Freight',
  'Warehousing & Storage',
  'Supply Chain Management',
  'Express Delivery',
];

const SOCIALS = [
  { icon: Facebook, label: 'Facebook' },
  { icon: Twitter, label: 'Twitter' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Instagram, label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-100">
      <div className="section-shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div>
          <a href="#home" className="group flex w-fit items-center rounded-lg bg-white p-2 transition-transform duration-300 hover:scale-[1.02]">
            <img
              src="/Eximity_Enterprises_Logo.png"
              alt="Eximity Enterprises"
              className="h-auto w-[220px] object-contain"
            />
          </a>
          <p className="mt-5 text-sm leading-relaxed">
            Eximity Enterprises delivers reliable freight, warehousing, and supply chain solutions across 150+ countries —
            moving your business forward, one delivery at a time.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#home"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.07] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-500 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">Quick Links</h3>
          <ul className="mt-5 space-y-3">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm transition-colors hover:text-brand-400">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Our services">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">Our Services</h3>
          <ul className="mt-5 space-y-3">
            {SERVICES.map((service) => (
              <li key={service}>
                <a href="#services" className="text-sm transition-colors hover:text-brand-400">
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">Get In Touch</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li>Harbor Point Plaza, 250 Dockside Avenue, Rotterdam, NL</li>
            <li>
              <a href="tel:+18005550199" className="transition-colors hover:text-brand-400">+1 (800) 555-0199</a>
            </li>
            <li>
              <a href="mailto:hello@translink-logistics.com" className="transition-colors hover:text-brand-400">
                hello@translink-logistics.com
              </a>
            </li>
            <li className="pt-1 text-xs text-navy-200">24/7 customer support, every day of the year.</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col items-center justify-between gap-4 py-6 text-xs text-navy-200 sm:flex-row">
          <p>© {new Date().getFullYear()} Eximity Enterprises. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#home" className="transition-colors hover:text-brand-400">Privacy Policy</a>
            <a href="#home" className="transition-colors hover:text-brand-400">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
