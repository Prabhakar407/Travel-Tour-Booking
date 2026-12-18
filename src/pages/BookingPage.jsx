import { motion } from 'framer-motion';
import {
  Briefcase,
  Check,
  CheckCircle2,
  Compass,
  CreditCard,
  Globe,
  Luggage,
  MapPin,
  Plane,
  QrCode,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { DESTINATIONS } from '../data/destinations';
import { formatPrice } from '../utils/currency';

const TIER_MULTIPLIER = {
  Standard: 1,
  'Premium (4★+ / Prem. Econ)': 1.25,
  'Luxury (5★ / Business)': 1.6,
};

const ADDONS = [
  { id: 'insurance', label: 'Comprehensive Travel & Medical Insurance', priceUSD: 35 },
  { id: 'chauffeur', label: 'Private Airport Chauffeur Transfers', priceUSD: 45 },
  { id: 'lounge', label: 'Airport VIP Lounge Pass', priceUSD: 40 },
  { id: 'visa', label: 'Express Visa & Permit Concierge', priceUSD: 55 },
];

export default function BookingPage({
  currency,
  defaultDate,
  defaultTravelers,
  onConfirmBooking,
  onOpenBookings,
}) {
  const [searchParams] = useSearchParams();
  const initialPkgId = searchParams.get('package');
  const initialType = searchParams.get('type') === 'tour' ? 'tour' : 'travel';
  const initialScope = searchParams.get('scope') || 'all';

  const [bookingType, setBookingType] = useState(initialType);
  const [scopeFilter, setScopeFilter] = useState(
    initialScope === 'domestic' || initialScope === 'international' ? initialScope : 'all'
  );
  const [selectedId, setSelectedId] = useState(() => {
    if (initialPkgId && DESTINATIONS.some((d) => d.id === initialPkgId)) {
      return initialPkgId;
    }
    if (initialScope === 'international') {
      return DESTINATIONS.find((d) => d.scope === 'international')?.id || DESTINATIONS[0].id;
    }
    return DESTINATIONS[0].id;
  });

  const [departureCity, setDepartureCity] = useState('Bengaluru (BLR)');
  const [date, setDate] = useState(defaultDate || '2026-12-26');
  const [adults, setAdults] = useState(defaultTravelers || 2);
  const [children, setChildren] = useState(0);
  const [tier, setTier] = useState('Standard');
  const [selectedAddons, setSelectedAddons] = useState(['insurance']);
  const [paymentPlan, setPaymentPlan] = useState('full');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedTicket, setConfirmedTicket] = useState(null);

  const visiblePackages = useMemo(() => {
    if (scopeFilter === 'all') return DESTINATIONS;
    return DESTINATIONS.filter((d) => d.scope === scopeFilter);
  }, [scopeFilter]);

  const selectedPkg = useMemo(
    () => DESTINATIONS.find((d) => d.id === selectedId) || DESTINATIONS[0],
    [selectedId]
  );

  const multiplier = TIER_MULTIPLIER[tier] || 1;
  const tourGuideFeeUSD = bookingType === 'tour' ? 95 * adults : 0;
  const baseAdultsUSD = selectedPkg.priceUSD * adults * multiplier;
  const baseChildrenUSD = selectedPkg.priceUSD * 0.7 * children * multiplier;
  const addonsUSD = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (sum, a) => sum + a.priceUSD * (adults + children),
    0
  );
  const subtotalUSD = baseAdultsUSD + baseChildrenUSD + tourGuideFeeUSD + addonsUSD;
  const taxesUSD = Math.round(subtotalUSD * 0.08);
  const totalUSD = Math.round(subtotalUSD + taxesUSD);
  const dueNowUSD = paymentPlan === 'deposit' ? Math.round(totalUSD * 0.2) : totalUSD;

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ref = `WL-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const record = {
      id: ref,
      bookingType,
      destination: selectedPkg,
      departureCity,
      travelerName: name,
      email,
      phone,
      date,
      adults,
      children,
      cabin: tier,
      addons: ADDONS.filter((a) => selectedAddons.includes(a.id)).map((a) => a.label),
      paymentPlan,
      notes,
      totalUSD,
      dueNowUSD,
      bookedAt: new Date().toLocaleDateString(),
    };
    onConfirmBooking(record);
    setConfirmedTicket(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedTicket) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-[#E9F6F6] px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="bg-gradient-to-r from-[#073B3A] via-[#009890] to-[#00C1D4] p-8 text-white sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-[#F2DEB6]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-widest text-[#F2DEB6] uppercase">
                    Reservation Confirmed
                  </p>
                  <h1 className="font-serif text-2xl font-bold sm:text-3xl">
                    Digital Boarding Pass & Voucher
                  </h1>
                </div>
              </div>
              <div className="rounded-xl border border-white/25 bg-[#073B3A]/70 px-4 py-2 text-right">
                <p className="text-[10px] tracking-wider text-[#E9F6F6] uppercase">Booking ID</p>
                <p className="font-mono text-lg font-bold text-[#F2DEB6]">{confirmedTicket.id}</p>
              </div>
            </div>
          </div>

          <div className="p-8 sm:p-10">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs font-semibold text-[#073B3A]/55 uppercase">
                    Package Selected
                  </p>
                  <p className="font-serif text-xl font-bold text-[#073B3A]">
                    {confirmedTicket.destination.title}
                  </p>
                  <p className="text-xs text-[#009890]">
                    {confirmedTicket.bookingType === 'tour'
                      ? 'Guided Tour Package'
                      : 'Complete Travel Package'}{' '}
                    • {confirmedTicket.destination.duration}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#073B3A]/55 uppercase">Lead Traveler</p>
                  <p className="font-semibold text-[#073B3A]">{confirmedTicket.travelerName}</p>
                  <p className="text-xs text-[#073B3A]/70">
                    {confirmedTicket.email} • {confirmedTicket.phone}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#073B3A]/55 uppercase">Route & Tier</p>
                  <p className="font-medium text-[#073B3A]">
                    From {confirmedTicket.departureCity} on {confirmedTicket.date}
                  </p>
                  <p className="text-xs text-[#073B3A]/70">
                    {confirmedTicket.adults} Adults
                    {confirmedTicket.children > 0
                      ? `, ${confirmedTicket.children} Children`
                      : ''}{' '}
                    • {confirmedTicket.cabin}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#009890]/20 bg-[#E9F6F6]/60 p-5">
                <div className="flex items-center justify-between border-b border-[#009890]/20 pb-3">
                  <span className="text-xs font-semibold text-[#073B3A]/70 uppercase">
                    E-Ticket Verification
                  </span>
                  <QrCode className="h-10 w-10 text-[#073B3A]" />
                </div>

                <div className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between text-[#073B3A]/75">
                    <span>Total Package Value</span>
                    <span className="font-semibold text-[#073B3A]">
                      {formatPrice(confirmedTicket.totalUSD, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#073B3A]/75">
                    <span>Paid / Authorized Now</span>
                    <span className="font-bold text-[#009890]">
                      {formatPrice(confirmedTicket.dueNowUSD, currency)}
                    </span>
                  </div>
                  {confirmedTicket.addons.length > 0 && (
                    <p className="pt-1 text-[11px] text-[#073B3A]/65">
                      Add-ons: {confirmedTicket.addons.join(', ')}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#073B3A]/15 pt-6">
              <button
                type="button"
                onClick={onOpenBookings}
                className="inline-flex items-center gap-2 rounded-lg bg-[#073B3A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#009890] cursor-pointer"
              >
                <Briefcase className="h-4 w-4" />
                View in My Trips
              </button>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmedTicket(null)}
                  className="rounded-lg border border-[#009890]/35 px-5 py-3 text-sm font-semibold text-[#073B3A] hover:bg-[#E9F6F6] cursor-pointer"
                >
                  Book Another Trip
                </button>
                <Link
                  to="/"
                  className="rounded-lg bg-[#FC6042] px-5 py-3 text-sm font-bold text-white hover:bg-[#e55034]"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
      className="min-h-screen bg-[#E9F6F6] text-[#073B3A]"
    >
      {/* Top Booking Banner */}
      <section className="relative overflow-hidden border-b border-[#009890]/25 bg-[#073B3A] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-75"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#073B3A]/75 via-[#073B3A]/45 to-transparent" />

        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8 qhd:max-w-[92vw] qhd:px-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#073B3A]/55 px-3 py-1 text-xs font-semibold text-[#F2DEB6]">
              <Sparkles className="h-3.5 w-3.5 text-[#FC6042]" />
              Concierge Reservation Desk
            </span>
            <h1 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
              Book Your Travel or Tour Package
            </h1>
            <p className="mt-1 text-sm text-[#E9F6F6]/90">
              Customize domestic circuits or international itineraries and get instant digital
              vouchers.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex items-center gap-2 rounded-2xl border border-white/25 bg-[#073B3A]/60 px-4 py-3 text-xs backdrop-blur-xs"
          >
            <ShieldCheck className="h-5 w-5 text-[#F2DEB6]" />
            <div>
              <p className="font-semibold text-white">Price-Lock Guarantee</p>
              <p className="text-[#E9F6F6]/80">Free changes up to 14 days before travel</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Split-Screen Booking Workspace */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8 qhd:max-w-[92vw] qhd:gap-x-20 qhd:px-6"
      >
        <div className="space-y-6 lg:col-span-8">
          {/* Step 1: Travel Package vs Guided Tour Package */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            className="rounded-3xl border border-[#009890]/20 bg-white p-6 shadow-xs"
          >
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#009890] uppercase">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E9F6F6] text-[#073B3A]">
                1
              </span>
              Choose Package Mode
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  id: 'travel',
                  icon: Plane,
                  title: 'Travel Package',
                  desc: 'Flights + Handpicked Stays + Airport Transfers. Ideal for flexible independent exploration.',
                  badge: 'Standard Fare',
                },
                {
                  id: 'tour',
                  icon: Compass,
                  title: 'Guided Tour Package',
                  desc: 'Dedicated Local Guide + Curated Sightseeing + Activity Passes + Stays & Transfers.',
                  badge: '+ Guided Sightseeing',
                },
              ].map((mode) => {
                const Icon = mode.icon;
                const active = bookingType === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setBookingType(mode.id)}
                    className={`flex flex-col items-start rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
                      active
                        ? 'border-[#009890] bg-[#E9F6F6]/60 shadow-sm'
                        : 'border-[#073B3A]/10 bg-white hover:border-[#00C1D4]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <Icon
                        className={`h-6 w-6 ${active ? 'text-[#009890]' : 'text-[#073B3A]/40'}`}
                      />
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          active
                            ? 'bg-[#009890] text-white'
                            : 'bg-[#F2DEB6] text-[#073B3A]'
                        }`}
                      >
                        {mode.badge}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-lg font-bold text-[#073B3A]">
                      {mode.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#073B3A]/75">{mode.desc}</p>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Step 2: Select Destination Package */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            className="rounded-3xl border border-[#009890]/20 bg-white p-6 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#009890] uppercase">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E9F6F6] text-[#073B3A]">
                  2
                </span>
                Select Destination
              </div>

              <div className="flex gap-1.5 rounded-lg bg-[#F2DEB6] p-1 text-xs font-bold">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'domestic', label: 'Domestic' },
                  { id: 'international', label: 'International' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setScopeFilter(tab.id)}
                    className={`rounded-md px-3 py-1 transition cursor-pointer ${
                      scopeFilter === tab.id
                        ? 'bg-[#073B3A] text-white shadow-xs'
                        : 'text-[#073B3A]/80 hover:text-[#073B3A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePackages.map((pkg) => {
                const active = selectedPkg.id === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedId(pkg.id)}
                    className={`group flex flex-col overflow-hidden rounded-2xl border-2 text-left transition cursor-pointer ${
                      active
                        ? 'border-[#009890] bg-[#E9F6F6]/60 shadow-md'
                        : 'border-[#073B3A]/10 bg-white hover:border-[#00C1D4]'
                    }`}
                  >
                    <div className="relative h-24 w-full overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        className="h-full w-full object-cover"
                      />
                      <span
                        className={`absolute top-2 left-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold text-white ${
                          pkg.scope === 'domestic' ? 'bg-[#009890]' : 'bg-[#073B3A]'
                        }`}
                      >
                        {pkg.scope === 'domestic' ? (
                          <MapPin className="h-2.5 w-2.5" />
                        ) : (
                          <Globe className="h-2.5 w-2.5" />
                        )}
                        {pkg.country}
                      </span>
                    </div>
                    <div className="p-3">
                      <p className="line-clamp-1 font-serif text-sm font-bold text-[#073B3A]">
                        {pkg.title}
                      </p>
                      <div className="mt-1 flex items-center justify-between text-xs">
                        <span className="text-[#073B3A]/65">{pkg.duration}</span>
                        <span className="font-bold text-[#009890]">
                          {formatPrice(pkg.priceUSD, currency)}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Step 3: Dates, Travelers & Add-Ons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            className="rounded-3xl border border-[#009890]/20 bg-white p-6 shadow-xs"
          >
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#009890] uppercase">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E9F6F6] text-[#073B3A]">
                3
              </span>
              Customize Dates, Guests & Enhancements
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#073B3A]/75">
                  Departure Hub
                </label>
                <select
                  value={departureCity}
                  onChange={(e) => setDepartureCity(e.target.value)}
                  className="w-full rounded-xl border border-[#009890]/25 bg-[#E9F6F6]/35 px-3 py-2.5 text-sm focus:border-[#00C1D4] focus:outline-none"
                >
                  <option>Bengaluru (BLR)</option>
                  <option>Mumbai (BOM)</option>
                  <option>New Delhi (DEL)</option>
                  <option>Hyderabad (HYD)</option>
                  <option>Chennai (MAA)</option>
                  <option>Singapore (SIN)</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#073B3A]/75">
                  Departure Date *
                </label>
                <input
                  required
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-[#009890]/25 bg-[#E9F6F6]/35 px-3 py-2.5 text-sm focus:border-[#00C1D4] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#073B3A]/75">
                  Stay & Flight Tier
                </label>
                <select
                  value={tier}
                  onChange={(e) => setTier(e.target.value)}
                  className="w-full rounded-xl border border-[#009890]/25 bg-[#E9F6F6]/35 px-3 py-2.5 text-sm focus:border-[#00C1D4] focus:outline-none"
                >
                  {Object.keys(TIER_MULTIPLIER).map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#073B3A]/75">
                  Adults (12+ yrs)
                </label>
                <select
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#009890]/25 bg-[#E9F6F6]/35 px-3 py-2.5 text-sm focus:border-[#00C1D4] focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Adult' : 'Adults'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#073B3A]/75">
                  Children (30% off)
                </label>
                <select
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#009890]/25 bg-[#E9F6F6]/35 px-3 py-2.5 text-sm focus:border-[#00C1D4] focus:outline-none"
                >
                  {[0, 1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Child' : 'Children'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold text-[#073B3A]/75">Optional Concierge Add-Ons</p>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex items-center justify-between rounded-xl border p-3 text-left text-xs transition cursor-pointer ${
                        checked
                          ? 'border-[#009890] bg-[#E9F6F6] text-[#073B3A]'
                          : 'border-[#073B3A]/15 bg-white text-[#073B3A]/80 hover:border-[#00C1D4]'
                      }`}
                    >
                      <span className="flex items-center gap-2 font-medium">
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            checked
                              ? 'border-[#009890] bg-[#009890] text-white'
                              : 'border-[#073B3A]/30 bg-white'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                        {addon.label}
                      </span>
                      <span className="ml-2 shrink-0 font-bold text-[#009890]">
                        +{formatPrice(addon.priceUSD, currency)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Step 4: Traveler Details & Payment Plan */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            className="rounded-3xl border border-[#009890]/20 bg-white p-6 shadow-xs"
          >
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#009890] uppercase">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E9F6F6] text-[#073B3A]">
                4
              </span>
              Traveler Contact & Payment Plan
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#073B3A]/75">
                  Lead Traveler Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="As shown on Govt. ID / Passport"
                  className="w-full rounded-xl border border-[#009890]/25 bg-[#E9F6F6]/35 px-3.5 py-2.5 text-sm focus:border-[#00C1D4] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#073B3A]/75">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#009890]/25 bg-[#E9F6F6]/35 px-3.5 py-2.5 text-sm focus:border-[#00C1D4] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#073B3A]/75">
                  Phone / WhatsApp *
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-[#009890]/25 bg-[#E9F6F6]/35 px-3.5 py-2.5 text-sm focus:border-[#00C1D4] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#073B3A]/75">
                  Special Requests / Dietary / Room Preferences
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Honeymoon decor, wheelchair access, connecting rooms..."
                  className="w-full rounded-xl border border-[#009890]/25 bg-[#E9F6F6]/35 px-3.5 py-2.5 text-sm focus:border-[#00C1D4] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { id: 'full', title: 'Pay Full Now', sub: 'Instant e-ticket issuance' },
                { id: 'deposit', title: '20% Reserve Deposit', sub: 'Balance 15 days pre-trip' },
                { id: 'emi', title: '0% Flexi EMI', sub: 'Split over 6 months' },
              ].map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setPaymentPlan(plan.id)}
                  className={`rounded-xl border p-3 text-left transition cursor-pointer ${
                    paymentPlan === plan.id
                      ? 'border-[#009890] bg-[#E9F6F6] text-[#073B3A]'
                      : 'border-[#073B3A]/15 bg-white text-[#073B3A]/80 hover:border-[#00C1D4]'
                  }`}
                >
                  <p className="text-xs font-bold">{plan.title}</p>
                  <p className="mt-0.5 text-[11px] text-[#073B3A]/65">{plan.sub}</p>
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column: Sticky Digital Boarding Pass Summary */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.2, 0.8, 0.2, 1] }}
              className="overflow-hidden rounded-3xl bg-[#073B3A] text-[#E9F6F6] shadow-2xl"
            >
            <div className="relative h-40">
              <img
                src={selectedPkg.image}
                alt={selectedPkg.title}
                className="h-full w-full object-cover opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#073B3A] via-[#073B3A]/30 to-transparent" />
              <div className="absolute bottom-3 left-5 right-5">
                <span className="rounded-full bg-[#F2DEB6] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#073B3A] uppercase">
                  {bookingType === 'tour' ? 'Guided Tour Pass' : 'Travel Package Pass'}
                </span>
                <h3 className="mt-1 font-serif text-xl font-bold text-white">
                  {selectedPkg.title}
                </h3>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#00C1D4]/25 bg-[#009890]/20 p-3.5 text-xs">
                <div>
                  <p className="text-[10px] text-[#F2DEB6] uppercase">From</p>
                  <p className="mt-0.5 font-semibold text-white">{departureCity}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#F2DEB6] uppercase">Departure</p>
                  <p className="mt-0.5 font-semibold text-white">{date}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#F2DEB6] uppercase">Guests</p>
                  <p className="mt-0.5 flex items-center gap-1 font-semibold text-white">
                    <Users className="h-3.5 w-3.5 text-[#00C1D4]" />
                    {adults}A{children > 0 ? `, ${children}C` : ''}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-[#F2DEB6] uppercase">Duration</p>
                  <p className="mt-0.5 flex items-center gap-1 font-semibold text-white">
                    <Luggage className="h-3.5 w-3.5 text-[#F2DEB6]" />
                    {selectedPkg.duration}
                  </p>
                </div>
              </div>

              {/* Perforated Ticket Divider */}
              <div className="my-5 flex items-center gap-2">
                <span className="h-px flex-1 border-t border-dashed border-[#E9F6F6]/25" />
                <Plane className="h-4 w-4 text-[#00C1D4]" />
                <span className="h-px flex-1 border-t border-dashed border-[#E9F6F6]/25" />
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-[#E9F6F6]/85">
                  <span>
                    Package Base ({adults}A{children > 0 ? ` + ${children}C` : ''})
                  </span>
                  <span>{formatPrice(baseAdultsUSD + baseChildrenUSD, currency)}</span>
                </div>
                {tourGuideFeeUSD > 0 && (
                  <div className="flex justify-between text-[#00C1D4]">
                    <span>Dedicated Local Tour Guide</span>
                    <span>+{formatPrice(tourGuideFeeUSD, currency)}</span>
                  </div>
                )}
                {addonsUSD > 0 && (
                  <div className="flex justify-between text-[#E9F6F6]/85">
                    <span>Concierge Add-Ons ({selectedAddons.length})</span>
                    <span>+{formatPrice(addonsUSD, currency)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#E9F6F6]/70">
                  <span>Taxes & Port Fees (8%)</span>
                  <span>{formatPrice(taxesUSD, currency)}</span>
                </div>

                <div className="mt-3 flex justify-between border-t border-[#E9F6F6]/20 pt-3 text-base font-bold text-white">
                  <span>Total Package</span>
                  <span>{formatPrice(totalUSD, currency)}</span>
                </div>

                {paymentPlan === 'deposit' && (
                  <div className="flex justify-between text-sm font-bold text-[#F2DEB6]">
                    <span>Due Today (20% Deposit)</span>
                    <span>{formatPrice(dueNowUSD, currency)}</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#FC6042] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#FC6042]/30 transition hover:bg-[#e55034] cursor-pointer"
              >
                <CreditCard className="h-4 w-4" />
                Confirm & Issue E-Ticket
              </button>

              <p className="mt-3 text-center text-[11px] text-[#E9F6F6]/65">
                Instant voucher • Saved to My Trips automatically
              </p>
            </div>
            </motion.div>
          </div>
        </aside>
      </form>
    </motion.div>
  );
}
