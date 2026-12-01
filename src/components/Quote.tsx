import { useState } from 'react';
import type { FormEvent } from 'react';
import { Loader2, CircleCheck, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import Reveal from '@/components/Reveal';

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  pickupLocation: string;
  deliveryDestination: string;
  shipmentType: string;
  weight: string;
  shippingMethod: string;
  requirements: string;
}

const EMPTY_FORM: FormState = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  pickupLocation: '',
  deliveryDestination: '',
  shipmentType: '',
  weight: '',
  shippingMethod: '',
  requirements: '',
};

const SHIPMENT_TYPES = ['General Cargo', 'Palletized Freight', 'Refrigerated Goods', 'Hazardous Materials', 'Vehicles & Machinery', 'Documents & Parcels'];
const SHIPPING_METHODS = ['Road Transportation', 'Air Freight', 'Sea Freight', 'Rail Freight', 'Multimodal', 'Not Sure — Advise Me'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<keyof FormState, string>>;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (!form.fullName.trim()) errors.fullName = 'Full name is required.';
  if (!form.email.trim()) errors.email = 'Email address is required.';
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!form.phone.trim()) errors.phone = 'Phone number is required.';
  if (!form.pickupLocation.trim()) errors.pickupLocation = 'Pickup location is required.';
  if (!form.deliveryDestination.trim()) errors.deliveryDestination = 'Delivery destination is required.';
  if (!form.shipmentType) errors.shipmentType = 'Please select a shipment type.';
  return errors;
}

const inputClass = (hasError: boolean) =>
  `w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-navy-900 placeholder-navy-300 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 ${
    hasError ? 'border-red-400' : 'border-navy-100'
  }`;

export default function Quote() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failure, setFailure] = useState('');

  const set = (key: keyof FormState) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validate(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setSubmitting(true);
    setFailure('');

    const { error } = await supabase.from('quote_requests').insert({
      full_name: form.fullName.trim(),
      company_name: form.companyName.trim() || null,
      email: form.email.trim(),
      phone: form.phone.trim(),
      pickup_location: form.pickupLocation.trim(),
      delivery_destination: form.deliveryDestination.trim(),
      shipment_type: form.shipmentType,
      shipping_method: form.shippingMethod || null,
      weight: form.weight.trim() || null,
      requirements: form.requirements.trim() || null,
    });

    if (error) {
      setFailure('We could not submit your request right now. Please try again, or contact us directly by phone or email.');
      setSubmitting(false);
      return;
    }

    setSubmitting(false);
    setSuccess(true);
    setForm(EMPTY_FORM);
  };

  return (
    <section id="quote" className="bg-white py-20 lg:py-28">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Request a Quote</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Pricing Built Around Your Shipment
            </h2>
            <p className="mt-5 leading-relaxed text-navy-600">
              Tell us what you need to move and where it needs to go. A dedicated logistics specialist will review your
              details and respond with a tailored, no-obligation quote — usually within one business hour.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                'Transparent pricing with no hidden fees',
                'Dedicated specialist assigned to your request',
                'Flexible options across road, air, and sea',
                'Volume discounts for recurring shipments',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-medium text-navy-800">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/10 text-brand-600">
                    <CircleCheck className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={100}>
            {success ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CircleCheck className="h-8 w-8 text-green-600" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-navy-900">Request Received!</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-navy-600">
                  Thank you for choosing TransLink Logistics. Your quotation request has been submitted successfully, and a
                  specialist will contact you shortly with pricing and transit options.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="mt-6 rounded-lg bg-navy-900 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-800"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-navy-100 bg-surface p-6 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="q-name" className="mb-1.5 block text-sm font-bold text-navy-900">Full Name *</label>
                    <input id="q-name" type="text" value={form.fullName} onChange={(e) => set('fullName')(e.target.value)} placeholder="Jane Doe" className={inputClass(!!errors.fullName)} />
                    {errors.fullName && <p className="mt-1 text-xs font-medium text-red-500">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="q-company" className="mb-1.5 block text-sm font-bold text-navy-900">Company Name</label>
                    <input id="q-company" type="text" value={form.companyName} onChange={(e) => set('companyName')(e.target.value)} placeholder="Acme Trading Co." className={inputClass(false)} />
                  </div>
                  <div>
                    <label htmlFor="q-email" className="mb-1.5 block text-sm font-bold text-navy-900">Email Address *</label>
                    <input id="q-email" type="email" value={form.email} onChange={(e) => set('email')(e.target.value)} placeholder="jane@company.com" className={inputClass(!!errors.email)} />
                    {errors.email && <p className="mt-1 text-xs font-medium text-red-500">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="q-phone" className="mb-1.5 block text-sm font-bold text-navy-900">Phone Number *</label>
                    <input id="q-phone" type="tel" value={form.phone} onChange={(e) => set('phone')(e.target.value)} placeholder="+1 (555) 000-0000" className={inputClass(!!errors.phone)} />
                    {errors.phone && <p className="mt-1 text-xs font-medium text-red-500">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="q-pickup" className="mb-1.5 block text-sm font-bold text-navy-900">Pickup Location *</label>
                    <input id="q-pickup" type="text" value={form.pickupLocation} onChange={(e) => set('pickupLocation')(e.target.value)} placeholder="City, Country" className={inputClass(!!errors.pickupLocation)} />
                    {errors.pickupLocation && <p className="mt-1 text-xs font-medium text-red-500">{errors.pickupLocation}</p>}
                  </div>
                  <div>
                    <label htmlFor="q-destination" className="mb-1.5 block text-sm font-bold text-navy-900">Delivery Destination *</label>
                    <input id="q-destination" type="text" value={form.deliveryDestination} onChange={(e) => set('deliveryDestination')(e.target.value)} placeholder="City, Country" className={inputClass(!!errors.deliveryDestination)} />
                    {errors.deliveryDestination && <p className="mt-1 text-xs font-medium text-red-500">{errors.deliveryDestination}</p>}
                  </div>
                  <div>
                    <label htmlFor="q-type" className="mb-1.5 block text-sm font-bold text-navy-900">Type of Shipment *</label>
                    <select id="q-type" value={form.shipmentType} onChange={(e) => set('shipmentType')(e.target.value)} className={inputClass(!!errors.shipmentType)}>
                      <option value="">Select shipment type</option>
                      {SHIPMENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.shipmentType && <p className="mt-1 text-xs font-medium text-red-500">{errors.shipmentType}</p>}
                  </div>
                  <div>
                    <label htmlFor="q-weight" className="mb-1.5 block text-sm font-bold text-navy-900">Approximate Weight</label>
                    <input id="q-weight" type="text" value={form.weight} onChange={(e) => set('weight')(e.target.value)} placeholder="e.g. 500 kg" className={inputClass(false)} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="q-method" className="mb-1.5 block text-sm font-bold text-navy-900">Preferred Shipping Method</label>
                    <select id="q-method" value={form.shippingMethod} onChange={(e) => set('shippingMethod')(e.target.value)} className={inputClass(false)}>
                      <option value="">Select shipping method</option>
                      {SHIPPING_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="q-requirements" className="mb-1.5 block text-sm font-bold text-navy-900">Additional Requirements</label>
                    <textarea id="q-requirements" value={form.requirements} onChange={(e) => set('requirements')(e.target.value)} placeholder="Dimensions, timelines, special handling instructions..." rows={4} className={`${inputClass(false)} resize-none`} />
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
                      Submitting Request...
                    </>
                  ) : (
                    'Submit Request'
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
