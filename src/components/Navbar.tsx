import { useEffect, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import Logo from '@/components/Logo';

const PRIMARY_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Product Categories', href: '#product-categories' },
  { label: 'Industries', href: '#industries' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Contact', href: '#contact' },
];

const DROPDOWNS = [
  {
    label: 'Export Solutions',
    href: '#export-solutions',
    links: [
      { label: 'Product Sourcing', href: '#export-solutions' },
      { label: 'Product Categories', href: '#product-categories' },
      { label: 'Export Coordination', href: '#export-solutions' },
    ],
  },
  {
    label: 'Logistics Services',
    href: '#logistics-services',
    links: [
      { label: 'Sea & Air Freight', href: '#logistics-services' },
      { label: 'Import Assistance', href: '#logistics-services' },
      { label: 'Documentation Support', href: '#logistics-services' },
    ],
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => {
    setOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-navy-900 py-2 text-xs text-navy-100 lg:block">
        <div className="section-shell flex items-center justify-between">
          <p className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 text-brand-500" />
            <span>Trade &amp; logistics enquiries:</span>
            <a href="tel:+919600028298" className="font-semibold text-white transition-colors hover:text-brand-400">+91 9600028298</a>
          </p>
          <p>India sourcing origin <span className="mx-2 text-brand-500">/</span> International market support</p>
        </div>
      </div>

      <div className={`transition-all duration-300 ${scrolled ? 'bg-white/95 shadow-lg shadow-navy-900/5 backdrop-blur' : 'bg-white'}`}>
        <nav className="section-shell flex h-[76px] items-center justify-between" aria-label="Main navigation">
          <Logo />

          <div className="hidden items-center gap-5 lg:flex">
            <ul className="flex items-center gap-5">
              {PRIMARY_LINKS.slice(0, 2).map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="nav-link">{link.label}</a>
                </li>
              ))}
              {DROPDOWNS.map((dropdown) => (
                <li key={dropdown.label} className="relative" onMouseEnter={() => setActiveDropdown(dropdown.label)} onMouseLeave={() => setActiveDropdown(null)}>
                  <a href={dropdown.href} className="nav-link inline-flex items-center gap-1">
                    {dropdown.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </a>
                  <div className={`absolute left-0 top-full w-56 pt-3 transition-all duration-200 ${activeDropdown === dropdown.label ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'}`}>
                    <div className="rounded-xl border border-navy-100 bg-white p-2 shadow-xl shadow-navy-900/10">
                      {dropdown.links.map((link) => (
                        <a key={link.label} href={link.href} className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-navy-700 transition-colors hover:bg-brand-50 hover:text-brand-700">
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
              {PRIMARY_LINKS.slice(2).map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="nav-link">{link.label}</a>
                </li>
              ))}
            </ul>
            <a href="#enquiries" className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600">
              Request a Quote
            </a>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <a href="#enquiries" className="hidden rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-bold text-white sm:inline-flex">Request a Quote</a>
            <button type="button" onClick={() => setOpen((value) => !value)} className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy-100 text-navy-900" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <div className={`overflow-hidden border-t border-navy-50 bg-white transition-all duration-300 lg:hidden ${open ? 'max-h-[720px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <ul className="section-shell flex flex-col gap-1 py-4">
            {[...PRIMARY_LINKS.slice(0, 2), ...DROPDOWNS.map((item) => ({ label: item.label, href: item.href })), ...PRIMARY_LINKS.slice(2)].map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={closeMenu} className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-50 hover:text-brand-600">{link.label}</a>
              </li>
            ))}
            <li className="pt-2">
              <a href="#enquiries" onClick={closeMenu} className="block rounded-lg bg-brand-500 px-3 py-2.5 text-center text-sm font-bold text-white">Request a Quote</a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
