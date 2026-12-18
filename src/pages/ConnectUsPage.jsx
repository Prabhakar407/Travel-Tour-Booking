import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import ConnectForm from '../components/ConnectForm';

export default function ConnectUsPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -12 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="min-h-screen overflow-x-clip bg-[#E9F6F6] py-8 text-[#073B3A] sm:py-10 qhd:flex qhd:min-h-[calc(100svh-4.25rem)] qhd:items-center qhd:justify-center qhd:py-10"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 qhd:max-w-6xl">
        <div className="overflow-hidden rounded-3xl border border-[#009890]/20 bg-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Sandy Beige Concierge Info Column */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between bg-[#F2DEB6] px-7 py-6 text-[#073B3A] sm:px-8 sm:py-7 lg:col-span-5"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#073B3A] px-3.5 py-1 text-xs font-bold tracking-wider text-[#E9F6F6] uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#00C1D4]" />
                  Connect Us
                </span>

                <h1 className="mt-5 font-serif text-3xl leading-tight font-bold sm:text-4xl">
                  Tell Us Where You Want to Go Next.
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-[#073B3A]/85">
                  Share your contact details and travel preferences. Whether you need a full holiday
                  package, visa assistance, hotel reservations, automobiles, or flight tickets, our
                  concierge replies within 30 minutes.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5 rounded-2xl bg-white/70 px-4 py-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#009890] text-white">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase text-[#009890]">Direct Desk</p>
                      <p className="text-sm font-bold text-[#073B3A]">+91 1800-555-0199</p>
                      <p className="text-xs text-[#073B3A]/70">Mon–Sun, 24/7 Live Assistance</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl bg-white/70 px-4 py-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FC6042] text-white">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase text-[#FC6042]">Concierge Email</p>
                      <p className="text-sm font-bold text-[#073B3A]">
                        concierge@wanderluxe.travel
                      </p>
                      <p className="text-xs text-[#073B3A]/70">Custom itineraries & group quotes</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl bg-white/70 px-4 py-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#073B3A] text-[#00C1D4]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase text-[#073B3A]">Regional Hubs</p>
                      <p className="text-sm font-bold text-[#073B3A]">
                        Bengaluru • Mumbai • New Delhi • Singapore
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#073B3A] px-4 py-2.5 text-xs text-[#E9F6F6]">
                <Clock className="h-5 w-5 shrink-0 text-[#00C1D4]" />
                <span>
                  Average callback time: <strong className="text-[#F2DEB6]">18 minutes</strong>{' '}
                  with a personalized quote & route plan.
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.48, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between gap-5 px-6 py-5 sm:px-8 sm:py-6 lg:col-span-7"
            >
              <ConnectForm compact initialService={initialService} />

              {/* Location Map — New Delhi below the Connect With Us form */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="border-t border-[#073B3A]/15 pt-5"
              >
                <h3 className="mb-2 font-serif text-2xl font-bold text-[#073B3A]">Location</h3>
                <div className="overflow-hidden rounded-xl border border-[#38BDF8] bg-[#E9F6F6]/40">
                  <div className="flex items-center justify-between gap-2 bg-[#073B3A] px-4 py-2 text-white">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-[#00C1D4]" />
                      <span className="text-xs font-bold">
                        Connaught Place, New Delhi, India
                      </span>
                    </div>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Connaught+Place,New+Delhi,India"
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg bg-[#FC6042] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#e55034]"
                    >
                      Open Map
                    </a>
                  </div>
                  <div className="h-44 w-full sm:h-48">
                    <iframe
                      title="WanderLuxe New Delhi Location Map"
                      src="https://www.google.com/maps?q=Connaught+Place,New+Delhi,India&output=embed"
                      className="h-full w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
