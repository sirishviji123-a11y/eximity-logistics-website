import { useState } from 'react';
import type { FormEvent } from 'react';
import { Mail, Phone, MapPin, Loader2, CircleCheck, AlertCircle, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import Reveal from '@/components/Reveal';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CONTACT_INFO = [
  { icon: Mail, label: 'Business Email', value: 'hello@translink-logistics.com', href: 'mailto:hello@translink-logistics.com' },
  { icon: Phone, label: 'Phone', value: '+1 (800) 555-0199', href: 'tel:+18005550199' },
  { icon: MapPin, label: 'Head Office', value: 'Harbor Point Plaza, 250 Dockside Avenue, Rotterdam, NL' },
];

const SOCIALS = [
  { icon: Facebook, label: 'Facebook' },
  { icon: Twitter, label: 'Twitter' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Instagram, label: 'Instagram' },
  { icon: Youtube, label: 'YouTube' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failure, setFailure] = useState('');

  const set = (key: keyof typeof form) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Your name is required.';
    if (!form.email.trim()) nextErrors.email = 'Email address is required.';
    else if (!EMAIL_RE.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (!form.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (!form.message.trim()) nextErrors.message = 'Please write a message.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setFailure('');

    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      subject: form.subject.trim(),
      message: form.message.trim(),
    });

    if (error) {
      setFailure('We could not send your message right now. Please try again or reach us by phone.');
      setSubmitting(false);
      return;
    }

    setSubmitting(false);
    setSuccess(true);
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-navy-900 placeholder-navy-300 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 ${
      hasError ? 'border-red-400' : 'border-navy-100'
    }`;

  return (
    <section id="contact" className="bg-surface py-20 lg:py-28">
      <div className="section-shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Contact Us</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Let&apos;s Move Your Business Forward
          </h2>
          <p className="mt-4 leading-relaxed text-navy-600">
            Questions, schedules, or a complex shipment to plan? Our team is available around the clock.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-5">
              {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4 rounded-xl border border-navy-100 bg-white p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-navy-400">{label}</p>
                    {href ? (
                      <a href={href} className="mt-0.5 block text-sm font-bold text-navy-900 transition-colors hover:text-brand-600">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-bold text-navy-900">{value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div className="overflow-hidden rounded-xl border border-navy-100 bg-navy-900">
                <div className="relative flex h-48 items-center justify-center">
                  <svg className="absolute inset-0 h-full w-full opacity-40" aria-hidden="true">
                    <defs>
                      <pattern id="mapgrid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#415682" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#mapgrid)" />
                    <path d="M0 120 C120 90 200 150 320 110 S 520 60 560 90" stroke="#FF9A23" strokeWidth="3" fill="none" strokeDasharray="8 6" />
                    <path d="M40 0 C80 80 180 130 260 192" stroke="#415682" strokeWidth="2" fill="none" />
                  </svg>
                  <div className="relative text-center">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-white shadow-lg shadow-brand-500/40">
                      <MapPin className="h-6 w-6" />
                    </span>
                    <p className="mt-3 text-sm font-bold text-white">Harbor Point Plaza</p>
                    <p className="text-xs text-navy-100">Rotterdam, Netherlands</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 px-5 py-4">
                  <p className="text-xs text-navy-100">Interactive map coming soon — visit us at the head office.</p>
                  <a
                    href="https://maps.google.com/?q=Rotterdam+Netherlands"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-lg bg-brand-500 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-600"
                  >
                    Open Maps
                  </a>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-navy-400">Follow Us</p>
                <div className="mt-3 flex gap-3">
                  {SOCIALS.map(({ icon: Icon, label }) => (
                    <a
                      key={label}
                      href="#contact"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-navy-600 shadow-sm ring-1 ring-navy-100 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-500 hover:text-white hover:ring-brand-500"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            {success ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CircleCheck className="h-8 w-8 text-green-600" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-navy-900">Message Sent!</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-navy-600">
                  Thanks for reaching out. Our support team has received your message and will reply within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="mt-6 rounded-lg bg-navy-900 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-800"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-navy-100 bg-white p-6 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-sm font-bold text-navy-900">Your Name *</label>
                    <input id="c-name" type="text" value={form.name} onChange={(e) => set('name')(e.target.value)} placeholder="Jane Doe" className={inputClass(!!errors.name)} />
                    {errors.name && <p className="mt-1 text-xs font-medium text-red-500">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-sm font-bold text-navy-900">Email Address *</label>
                    <input id="c-email" type="email" value={form.email} onChange={(e) => set('email')(e.target.value)} placeholder="jane@company.com" className={inputClass(!!errors.email)} />
                    {errors.email && <p className="mt-1 text-xs font-medium text-red-500">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="mb-1.5 block text-sm font-bold text-navy-900">Phone Number</label>
                    <input id="c-phone" type="tel" value={form.phone} onChange={(e) => set('phone')(e.target.value)} placeholder="+1 (555) 000-0000" className={inputClass(false)} />
                  </div>
                  <div>
                    <label htmlFor="c-subject" className="mb-1.5 block text-sm font-bold text-navy-900">Subject *</label>
                    <input id="c-subject" type="text" value={form.subject} onChange={(e) => set('subject')(e.target.value)} placeholder="How can we help?" className={inputClass(!!errors.subject)} />
                    {errors.subject && <p className="mt-1 text-xs font-medium text-red-500">{errors.subject}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-message" className="mb-1.5 block text-sm font-bold text-navy-900">Message *</label>
                    <textarea id="c-message" value={form.message} onChange={(e) => set('message')(e.target.value)} placeholder="Tell us about your shipment or question..." rows={5} className={`${inputClass(!!errors.message)} resize-none`} />
                    {errors.message && <p className="mt-1 text-xs font-medium text-red-500">{errors.message}</p>}
                  </div>
                </div>

                {failure && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-4">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                    <p className="text-sm text-red-600">{failure}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition-all duration-300 hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
