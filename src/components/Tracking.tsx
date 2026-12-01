import { useCallback, useEffect, useRef, useState } from 'react';
import { PackageSearch, Loader2, AlertCircle, MapPin, CalendarDays, Plane, CircleCheck } from 'lucide-react';
import type { Shipment } from '@/lib/tracking';
import { TRACKING_STAGES, formatDate } from '@/lib/tracking';
import { supabase } from '@/lib/supabase';
import Reveal from '@/components/Reveal';

type Status = 'idle' | 'loading' | 'found' | 'error';

export default function Tracking({ pendingTrackingId, onConsumed }: { pendingTrackingId: string | null; onConsumed: () => void }) {
  const [inputValue, setInputValue] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const sectionRef = useRef<HTMLElement | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);

  const lookup = useCallback(async (rawId: string) => {
    const id = rawId.trim().toUpperCase();
    if (!id) {
      setStatus('error');
      setErrorMessage('Please enter a tracking ID.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    const { data, error } = await supabase
      .from('shipments')
      .select('*')
      .eq('tracking_id', id)
      .maybeSingle();

    if (error) {
      setStatus('error');
      setErrorMessage('Something went wrong while checking that tracking ID. Please try again.');
      return;
    }

    if (!data) {
      setStatus('error');
      setErrorMessage(`No shipment found for "${id}". Please check the ID and try again.`);
      return;
    }

    setShipment(data as Shipment);
    setStatus('found');
  }, []);

  useEffect(() => {
    if (pendingTrackingId) {
      setInputValue(pendingTrackingId);
      void lookup(pendingTrackingId);
      onConsumed();
    }
  }, [pendingTrackingId, lookup, onConsumed]);

  useEffect(() => {
    if (status === 'found' || status === 'error') {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [status]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void lookup(inputValue);
  };

  return (
    <section id="tracking" ref={sectionRef} className="bg-surface py-20 lg:py-28">
      <div className="section-shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Track Shipment</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Where Is My Cargo Right Now?
          </h2>
          <p className="mt-4 leading-relaxed text-navy-600">
            Enter your tracking ID for a live status update, current location, and delivery timeline. Try{' '}
            <button
              type="button"
              onClick={() => setInputValue('TLX-2024-90251')}
              className="font-semibold text-brand-600 underline underline-offset-2 hover:text-brand-700"
            >
              TLX-2024-90251
            </button>{' '}
            or{' '}
            <button
              type="button"
              onClick={() => setInputValue('TLX-2024-77310')}
              className="font-semibold text-brand-600 underline underline-offset-2 hover:text-brand-700"
            >
              TLX-2024-77310
            </button>
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-10 max-w-3xl">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 rounded-2xl border border-navy-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5"
          >
            <label htmlFor="tracking-id" className="sr-only">Tracking ID</label>
            <div className="relative flex-1">
              <PackageSearch className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-300" />
              <input
                id="tracking-id"
                type="text"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                placeholder="Enter Tracking ID (e.g. TLX-2024-88412)"
                className="w-full rounded-lg border border-navy-100 bg-surface py-3 pl-12 pr-4 text-sm font-medium text-navy-900 placeholder-navy-300 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
              />
            </div>
            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-8 py-3 text-sm font-bold text-white shadow-md shadow-brand-500/25 transition-all duration-300 hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Checking...
                </>
              ) : (
                'Track Shipment'
              )}
            </button>
          </form>
        </Reveal>

        <div ref={resultRef} className="mx-auto mt-8 max-w-4xl" role="status" aria-live="polite">
          {status === 'loading' && (
            <div className="flex items-center justify-center gap-3 rounded-2xl border border-navy-100 bg-white p-10 text-sm font-medium text-navy-600">
              <Loader2 className="h-5 w-5 animate-spin text-brand-500" />
              Locating your shipment...
            </div>
          )}

          {status === 'error' && (
            <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-6">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
              <div>
                <p className="font-bold text-red-700">Tracking ID not found</p>
                <p className="mt-1 text-sm text-red-600">{errorMessage}</p>
              </div>
            </div>
          )}

          {status === 'found' && shipment && (
            <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-xl shadow-navy-900/5">
              <div className="flex flex-col gap-4 border-b border-navy-50 bg-navy-900 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-100">Tracking ID</p>
                  <p className="mt-0.5 text-xl font-extrabold text-white">{shipment.tracking_id}</p>
                </div>
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-500 px-4 py-1.5 text-sm font-bold text-white">
                  <CircleCheck className="h-4 w-4" />
                  {shipment.status}
                </span>
              </div>

              <div className="grid gap-6 px-6 py-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">Origin</p>
                  <p className="mt-1 text-sm font-bold text-navy-900">{shipment.origin}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">Destination</p>
                  <p className="mt-1 text-sm font-bold text-navy-900">{shipment.destination}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">Dispatch Date</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-navy-900">
                    <CalendarDays className="h-4 w-4 text-brand-500" />
                    {formatDate(shipment.dispatch_date)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">Estimated Delivery</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-navy-900">
                    <CalendarDays className="h-4 w-4 text-brand-500" />
                    {formatDate(shipment.estimated_delivery)}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">Current Location</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-navy-900">
                    <MapPin className="h-4 w-4 text-brand-500" />
                    {shipment.current_location}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">Service</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-navy-900">
                    <Plane className="h-4 w-4 text-brand-500" />
                    {shipment.service || 'Standard Freight'}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-8 sm:px-8">
                <div className="flex items-center justify-between text-xs font-bold text-navy-600">
                  <span>Delivery Progress</span>
                  <span className="text-brand-600">{shipment.progress}%</span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-navy-100">
                  <div
                    className="h-full rounded-full bg-brand-500 transition-all duration-1000"
                    style={{ width: `${shipment.progress}%` }}
                  />
                </div>

                <ol className="mt-8 grid gap-4 sm:grid-cols-5">
                  {TRACKING_STAGES.map((stage, i) => {
                    const isDone = shipment.progress >= stage.threshold;
                    return (
                      <li key={stage.label} className="relative">
                        <div className="flex items-center sm:flex-col sm:items-start">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-colors ${
                              isDone
                                ? 'bg-brand-500 text-white'
                                : 'bg-navy-100 text-navy-400'
                            }`}
                          >
                            {isDone ? <CircleCheck className="h-4 w-4" /> : i + 1}
                          </span>
                          {i < TRACKING_STAGES.length - 1 && (
                            <span className={`mx-2 h-0.5 flex-1 sm:mx-0 sm:mt-2 sm:h-0.5 sm:w-full ${isDone ? 'bg-brand-500' : 'bg-navy-100'}`} aria-hidden="true" />
                          )}
                        </div>
                        <p className={`mt-2 text-sm font-bold ${isDone ? 'text-navy-900' : 'text-navy-400'}`}>{stage.label}</p>
                        <p className="text-xs leading-snug text-navy-400">{stage.description}</p>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
