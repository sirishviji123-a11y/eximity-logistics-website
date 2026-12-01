import { ArrowRight, BriefcaseBusiness, CarFront, Coffee, Factory, House, Leaf, Shirt, ShoppingBag, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from '@/components/Reveal';

interface Category {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: string;
}

const CATEGORIES: Category[] = [
  { icon: Leaf, title: 'Agricultural Products', description: 'Discuss sourcing requirements for agricultural and naturally sourced product categories.', accent: 'from-emerald-700 to-emerald-950' },
  { icon: Shirt, title: 'Textiles & Garments', description: 'Explore product enquiries across apparel, fabrics and textile-related categories.', accent: 'from-rose-700 to-rose-950' },
  { icon: Coffee, title: 'Food Products', description: 'Share your food product requirements, destination and commercial expectations.', accent: 'from-amber-700 to-amber-950' },
  { icon: Wrench, title: 'Engineering Goods', description: 'Discuss engineering product needs, specifications and sourcing preferences.', accent: 'from-slate-600 to-slate-950' },
  { icon: Factory, title: 'Industrial Products', description: 'Explore sourcing discussions for industrial and business-use products.', accent: 'from-sky-700 to-sky-950' },
  { icon: CarFront, title: 'Automotive Components', description: 'Share component requirements, quantities and destination market details.', accent: 'from-red-700 to-red-950' },
  { icon: House, title: 'Home & Lifestyle Products', description: 'Discuss home, decor and lifestyle product sourcing opportunities.', accent: 'from-orange-700 to-orange-950' },
  { icon: ShoppingBag, title: 'Consumer Goods', description: 'Explore consumer product categories based on your market and supply needs.', accent: 'from-cyan-700 to-cyan-950' },
  { icon: BriefcaseBusiness, title: 'General Merchandise', description: 'Start a conversation about product requirements outside a defined category.', accent: 'from-navy-700 to-navy-950' },
];

interface ProductCategoriesProps {
  onSelectCategory: (category: string) => void;
}

export default function ProductCategories({ onSelectCategory }: ProductCategoriesProps) {
  return (
    <section id="product-categories" className="bg-surface py-20 lg:py-28">
      <div className="section-shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Product Categories</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Explore Sourcing Possibilities from India.</h2>
          <p className="mt-4 leading-relaxed text-navy-600">These are product categories we can discuss based on your requirements, supplier availability and commercial arrangements. No inventory or stock availability is implied.</p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map(({ icon: Icon, title, description, accent }, index) => (
            <Reveal key={title} delay={(index % 3) * 70}>
              <article className="group overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/10">
                <div className={`relative flex h-32 items-end overflow-hidden bg-gradient-to-br ${accent} p-5`}>
                  <div className="absolute -right-4 -top-8 h-28 w-28 rounded-full border-[18px] border-white/10" aria-hidden="true" />
                  <div className="absolute right-8 top-6 h-12 w-12 rounded-full border border-brand-500/50" aria-hidden="true" />
                  <Icon className="relative h-10 w-10 text-white transition-transform duration-500 group-hover:scale-110" strokeWidth={1.7} />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-navy-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{description}</p>
                  <button type="button" onClick={() => onSelectCategory(title)} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition-colors hover:text-brand-600">
                    Enquire Now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
