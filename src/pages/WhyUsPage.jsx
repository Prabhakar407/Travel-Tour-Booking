import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  Clock,
  Headphones,
  Minus,
  Plane,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TypewriterText from '../components/TypewriterText';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Route Mapping',
    subtitle: 'Tailored to your pace, budget & travel style',
    detail:
      'Pick a ready-made domestic or international package, or tell our route architects your preferred travel dates, pace, and hotel tier. We design itineraries around real transit times—no rushed sightseeing.',
    metric: '15-min consultation',
  },
  {
    step: '02',
    title: 'Flights, Rail & Boutique Stays',
    subtitle: 'Hand-vetted properties and preferred airline fares',
    detail:
      'Every hotel, houseboat, alpine lodge, and private transfer is personally inspected for location, safety, and hospitality standards—often at contracted rates lower than public portals.',
    metric: '4.8★ avg property rating',
  },
  {
    step: '03',
    title: 'Visa & Documentation Concierge',
    subtitle: 'Zero paperwork stress for international borders',
    detail:
      'From Schengen appointments and Japanese e-Visas to Ladakh Inner Line Permits, our documentation desk prepares your cover letters, flight itineraries, and hotel vouchers cleanly.',
    metric: '98.6% approval rate',
  },
  {
    step: '04',
    title: '24/7 On-Trip Command Desk',
    subtitle: 'Real humans on WhatsApp & phone in every time zone',
    detail:
      'Flight delayed? Want to swap a museum day for a coastal cruise? Reach your dedicated trip concierge within 90 seconds—before, during, and after your journey.',
    metric: '< 90s response time',
  },
];

const COMPARISON = [
  { feature: 'Dedicated Human Trip Concierge (24/7)', wanderluxe: true, ota: false },
  { feature: 'End-to-End Visa & Permit Filing', wanderluxe: true, ota: false },
  { feature: 'Curated Local Guides & Private Transfers', wanderluxe: true, ota: 'Paid extra / unvetted' },
  { feature: 'Price-Lock & Zero Hidden Surprises', wanderluxe: true, ota: false },
  { feature: 'Free Rescheduling up to 14 Days Prior', wanderluxe: true, ota: 'Strict airline penalties' },
];

const FAQS = [
  {
    q: 'Can I customize a domestic or international package before booking?',
    a: 'Yes! On our Booking Page you can choose between a complete Travel Package (Flights + Stays + Transfers) or a Guided Tour Package, adjust traveler counts, upgrade cabin/stay tiers, and add special requests.',
  },
  {
    q: 'Are international visas included in the package fare?',
    a: 'Destinations like Dubai and Japan include visa processing in the package, while Schengen countries include full visa documentation, appointment scheduling, and travel insurance guidance.',
  },
  {
    q: 'How does the 20% Deposit reservation option work?',
    a: 'Lock in your flights and boutique hotel rooms with just 20% upfront on the Booking Page, and pay the remaining balance 15 days prior to departure.',
  },
  {
    q: 'Do you handle group tours and corporate retreats?',
    a: 'Absolutely. We organize family reunions, honeymoon escapes, and corporate offsites for groups ranging from 2 to 80+ travelers.',
  },
];

export default function WhyUsPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [activeStep]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 14 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-[#E9F6F6] text-[#073B3A]"
    >
      {/* Swiss Grid Header */}
      <section className="relative flex min-h-[calc(100svh-4.1rem)] flex-col justify-center overflow-hidden border-b border-[#009890]/25 bg-[#073B3A] text-white sm:min-h-[calc(100svh-4.35rem)] lg:h-[calc(100svh-4.35rem)] qhd:block qhd:h-auto qhd:min-h-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-75"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#073B3A]/85 via-[#073B3A]/60 to-[#009890]/25" />

        <div className="relative mx-auto w-full max-w-6xl px-4 py-8 text-center sm:px-6 lg:px-8 lg:py-8 qhd:py-20">
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00C1D4]/40 bg-[#073B3A]/75 px-4 py-1.5 text-xs font-bold tracking-widest text-[#F2DEB6] uppercase backdrop-blur-sm">
              <Award className="h-3.5 w-3.5 text-[#00C1D4]" />
              Why WanderLuxe
            </span>

            <h1 className="mt-5 font-serif text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Precision-Engineered Travel.{' '}
              <TypewriterText
                text="Human Warmth at Every Mile."
                className="block text-[#F2DEB6]"
              />
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#E9F6F6]/90 sm:text-base">
              We combine smart itinerary technology with real destination specialists—so you’re
              never stranded with automated bots when plans shift.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FC6042] px-6 py-2.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#e55034]"
              >
                Plan & Book Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/connect-us"
                className="inline-flex items-center gap-2 rounded-lg border border-white/50 bg-[#073B3A]/75 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#00C1D4] hover:bg-[#00C1D4] hover:text-[#073B3A]"
              >
                Talk to a Specialist
              </Link>
            </div>
          </motion.div>

          {/* Balanced 4-Column Frosted Metric Strip */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.94, y: 14 }}
            animate={{ opacity: 1, scaleX: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-10 grid max-w-5xl grid-cols-2 overflow-hidden rounded-2xl border border-white/25 bg-[#073B3A]/75 text-center shadow-2xl backdrop-blur-md md:grid-cols-4"
          >
            {[
              { icon: ShieldCheck, value: '18,400+', label: 'Verified Trips Completed' },
              { icon: Plane, value: '45+ Nations', label: 'Plus 28 Indian States' },
              { icon: Clock, value: '< 90 sec', label: '24/7 Concierge Reply Time' },
              { icon: Headphones, value: '4.9 / 5.0', label: 'Post-Trip Satisfaction' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex flex-col items-center justify-center border-r border-b border-white/15 px-3 py-3 transition hover:bg-white/10 sm:px-4 sm:py-3.5 md:border-b-0 last:border-r-0"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Icon className="h-4 w-4 shrink-0 text-[#00C1D4] sm:h-5 sm:w-5" />
                    <p className="font-serif text-lg font-bold text-white sm:text-xl">
                      {item.value}
                    </p>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#E9F6F6]/80">{item.label}</p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Interactive 4-Step Journey Architecture */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 qhd:max-w-[92vw] qhd:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="text-xs font-bold tracking-widest text-[#009890] uppercase">
            How We Operate
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#073B3A]">
            Four Pillars of a Stress-Free Journey
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 qhd:gap-x-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3 lg:col-span-5"
          >
            {PROCESS_STEPS.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-500 ease-out cursor-pointer ${
                  activeStep === idx
                    ? 'border-[#009890] bg-white shadow-md'
                    : 'border-[#009890]/15 bg-white/60 hover:bg-white'
                }`}
              >
                <span
                  className={`font-mono text-sm font-bold ${
                    activeStep === idx ? 'text-[#FC6042]' : 'text-[#073B3A]/45'
                  }`}
                >
                  {s.step}
                </span>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#073B3A]">{s.title}</h3>
                  <p className="mt-0.5 text-xs text-[#073B3A]/65">{s.subtitle}</p>
                </div>
              </button>
            ))}
          </motion.div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={PROCESS_STEPS[activeStep].step}
                initial={{ opacity: 0, y: 16, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.985 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between rounded-3xl bg-[#073B3A] p-8 text-white sm:p-10"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#009890]/35 px-3 py-1 font-mono text-xs font-semibold text-[#00C1D4]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Step {PROCESS_STEPS[activeStep].step} • {PROCESS_STEPS[activeStep].metric}
                  </span>
                  <h3 className="mt-5 font-serif text-3xl font-bold">
                    {PROCESS_STEPS[activeStep].title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#E9F6F6]/85">
                    {PROCESS_STEPS[activeStep].detail}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-center border-t border-[#E9F6F6]/15 pt-6 lg:justify-between">
                  <span className="hidden text-xs text-[#F2DEB6] lg:inline">
                    Included with every Domestic & International booking
                  </span>
                  <Link
                    to="/book"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#FC6042] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#e55034]"
                  >
                    Book a Trip
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Comparison Matrix & FAQ */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 qhd:max-w-[92vw] qhd:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 qhd:gap-x-20">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-[#009890]/20 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-serif text-2xl font-bold text-[#073B3A]">
              WanderLuxe vs. Standard Booking Sites
            </h3>
            <p className="mt-1 text-xs text-[#073B3A]/65">
              See what’s built into every package at no extra concierge fee.
            </p>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#073B3A]/15 text-xs font-bold text-[#073B3A]/60 uppercase">
                    <th className="py-3 pr-4">Capability</th>
                    <th className="px-4 py-3 text-[#009890]">WanderLuxe</th>
                    <th className="py-3 pl-4 text-[#073B3A]/45">Generic Portals</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#073B3A]/10">
                  {COMPARISON.map((row) => (
                    <tr key={row.feature}>
                      <td className="py-3.5 pr-4 font-medium text-[#073B3A]">{row.feature}</td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E9F6F6] text-[#009890]">
                          <Check className="h-4 w-4" />
                        </span>
                      </td>
                      <td className="py-3.5 pl-4 text-xs text-[#073B3A]/60">
                        {row.ota === false ? (
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F2DEB6]/60 text-[#073B3A]/60">
                            <Minus className="h-3.5 w-3.5" />
                          </span>
                        ) : (
                          row.ota
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-[#009890]/20 bg-white p-6 sm:p-8 lg:col-span-5"
          >
            <h3 className="font-serif text-2xl font-bold text-[#073B3A]">Common Questions</h3>
            <div className="mt-5 space-y-3">
              {FAQS.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-2xl border border-[#009890]/20 bg-[#E9F6F6]/45"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-3 p-4 text-left text-sm font-semibold text-[#073B3A] cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#009890] transition ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden border-t border-[#009890]/15 bg-white"
                        >
                          <div className="px-4 py-3 text-xs leading-relaxed text-[#073B3A]/80">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
