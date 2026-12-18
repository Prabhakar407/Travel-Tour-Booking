import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Globe,
  MapPin,
  Plane,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { formatPrice } from '../utils/currency';

const CABIN_MULTIPLIER = {
  Economy: 1,
  'Premium Economy': 1.25,
  Business: 1.6,
};

export default function BookingModal({
  destination,
  defaultDate,
  defaultTravelers,
  currency,
  onClose,
  onConfirmBooking,
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(defaultDate || '2026-12-26');
  const [adults, setAdults] = useState(defaultTravelers || 2);
  const [children, setChildren] = useState(0);
  const [cabin, setCabin] = useState('Economy');
  const [notes, setNotes] = useState('');
  const [confirmedTicket, setConfirmedTicket] = useState(null);

  if (!destination) return null;

  const multiplier = CABIN_MULTIPLIER[cabin] || 1;
  const adultSubtotal = destination.priceUSD * adults * multiplier;
  const childSubtotal = destination.priceUSD * 0.7 * children * multiplier;
  const taxesUSD = Math.round((adultSubtotal + childSubtotal) * 0.08);
  const totalUSD = Math.round(adultSubtotal + childSubtotal + taxesUSD);

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookingRef = `WL-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const bookingRecord = {
      id: bookingRef,
      destination,
      travelerName: name,
      email,
      phone,
      date,
      adults,
      children,
      cabin,
      notes,
      totalUSD,
      bookedAt: new Date().toLocaleDateString(),
    };
    onConfirmBooking(bookingRecord);
    setConfirmedTicket(bookingRecord);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {confirmedTicket ? (
            <div className="p-8 text-center sm:p-12">
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 text-teal-600"
              >
                <CheckCircle2 className="h-9 w-9" />
              </motion.div>

              <h3 className="mt-5 font-serif text-3xl font-bold text-slate-900">
                Booking Confirmed!
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Your itinerary and e-ticket have been reserved. Check{' '}
                <span className="font-semibold text-slate-900">My Trips</span> anytime.
              </p>

              <div className="mx-auto mt-7 max-w-md rounded-2xl border border-slate-200 bg-slate-50 p-5 text-left">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <span className="text-xs font-semibold text-slate-500 uppercase">
                    Booking Reference
                  </span>
                  <span className="font-mono text-sm font-bold text-teal-700">
                    {confirmedTicket.id}
                  </span>
                </div>
                <div className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Package</span>
                    <span className="font-semibold text-slate-900">
                      {confirmedTicket.destination.title}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Lead Traveler</span>
                    <span className="font-medium text-slate-900">
                      {confirmedTicket.travelerName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Departure</span>
                    <span className="font-medium text-slate-900">{confirmedTicket.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Guests & Class</span>
                    <span className="font-medium text-slate-900">
                      {confirmedTicket.adults} Adults
                      {confirmedTicket.children > 0 ? `, ${confirmedTicket.children} Children` : ''} •{' '}
                      {confirmedTicket.cabin}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                    <span>Total Paid</span>
                    <span>{formatPrice(confirmedTicket.totalUSD, currency)}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-7 rounded-xl bg-slate-900 px-8 py-3 text-sm font-semibold text-white hover:bg-teal-600 cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="bg-slate-50 p-6 sm:p-8 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={destination.image}
                    alt={destination.title}
                    className="h-44 w-full object-cover"
                  />
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs font-semibold">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-white ${
                      destination.scope === 'domestic' ? 'bg-teal-600' : 'bg-indigo-600'
                    }`}
                  >
                    {destination.scope === 'domestic' ? (
                      <MapPin className="h-3 w-3" />
                    ) : (
                      <Globe className="h-3 w-3" />
                    )}
                    {destination.scope === 'domestic' ? 'Domestic' : 'International'}
                  </span>
                  <span className="flex items-center gap-1 text-slate-600">
                    <Clock className="h-3.5 w-3.5 text-teal-600" />
                    {destination.duration}
                  </span>
                </div>

                <h3 className="mt-2 font-serif text-2xl font-bold text-slate-900">
                  {destination.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {destination.location}, {destination.country}
                </p>

                <div className="mt-5">
                  <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Package Inclusions
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {destination.inclusions.map((inc) => (
                      <li key={inc} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Itinerary Snapshot
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {destination.itinerary.map((day) => (
                      <li key={day} className="text-xs leading-relaxed text-slate-600">
                        {day}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-6 sm:p-8 lg:col-span-7">
                <h4 className="font-serif text-2xl font-bold text-slate-900">
                  Complete Your Reservation
                </h4>
                <p className="mt-1 text-xs text-slate-500">
                  Instant confirmation with free cancellation up to 14 days before departure.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Lead Traveler Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Departure Date *
                    </label>
                    <input
                      required
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Flight / Stay Tier
                    </label>
                    <select
                      value={cabin}
                      onChange={(e) => setCabin(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
                    >
                      <option value="Economy">Economy (Standard)</option>
                      <option value="Premium Economy">Premium Economy (+25%)</option>
                      <option value="Business">Business Luxury (+60%)</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Adults (12+ yrs)
                    </label>
                    <select
                      value={adults}
                      onChange={(e) => setAdults(Number(e.target.value))}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Children (30% off)
                    </label>
                    <select
                      value={children}
                      onChange={(e) => setChildren(Number(e.target.value))}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
                    >
                      {[0, 1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Special Requests (Optional)
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Honeymoon setup, vegetarian meals, airport pickup..."
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>
                      Base Fare ({adults} Adult{adults > 1 ? 's' : ''}
                      {children > 0 ? `, ${children} Child` : ''})
                    </span>
                    <span>{formatPrice(adultSubtotal + childSubtotal, currency)}</span>
                  </div>
                  <div className="mt-1.5 flex justify-between text-slate-600">
                    <span>Taxes & Visa/Port Fees (8%)</span>
                    <span>{formatPrice(taxesUSD, currency)}</span>
                  </div>
                  <div className="mt-3 flex justify-between border-t border-slate-200 pt-2.5 text-base font-bold text-slate-900">
                    <span>Total Payable</span>
                    <span className="text-teal-700">{formatPrice(totalUSD, currency)}</span>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-teal-600" />
                    SSL Encrypted • Zero Hidden Fees
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/20 transition hover:from-teal-700 hover:to-cyan-700 cursor-pointer"
                  >
                    <Plane className="h-4 w-4" />
                    Confirm Booking
                  </button>
                </div>
              </form>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
