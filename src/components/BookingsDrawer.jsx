import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Globe, MapPin, Trash2, X, Briefcase } from 'lucide-react';
import { formatPrice } from '../utils/currency';

export default function BookingsDrawer({
  isOpen,
  onClose,
  bookings,
  currency,
  onCancelBooking,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#009890]/20 bg-[#073B3A] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <Briefcase className="h-5 w-5 text-[#00C1D4]" />
                <h3 className="font-serif text-xl font-bold text-white">
                  My Booked Trips ({bookings.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close bookings drawer"
                className="rounded-full p-2 text-[#E9F6F6] hover:bg-[#009890]/30 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {bookings.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                    <Briefcase className="h-7 w-7" />
                  </div>
                  <p className="mt-4 text-base font-semibold text-slate-800">No trips booked yet</p>
                  <p className="mt-1 max-w-xs text-xs text-slate-500">
                    Explore our domestic and international packages and click &ldquo;Book Now&rdquo;
                    to reserve your itinerary.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="rounded-2xl border border-[#009890]/20 bg-[#E9F6F6]/60 p-4 shadow-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] font-bold text-[#009890]">
                              {b.id}
                            </span>
                            {b.bookingType && (
                              <span className="rounded bg-[#F2DEB6] px-1.5 py-0.5 text-[10px] font-bold text-[#073B3A] uppercase">
                                {b.bookingType === 'tour' ? 'Guided Tour' : 'Travel Pkg'}
                              </span>
                            )}
                          </div>
                          <h4 className="font-serif text-lg font-bold text-[#073B3A]">
                            {b.destination.title}
                          </h4>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white ${
                            b.destination.scope === 'domestic' ? 'bg-[#009890]' : 'bg-[#073B3A]'
                          }`}
                        >
                          {b.destination.scope === 'domestic' ? (
                            <MapPin className="h-3 w-3" />
                          ) : (
                            <Globe className="h-3 w-3" />
                          )}
                          {b.destination.scope === 'domestic' ? 'Domestic' : 'Intl'}
                        </span>
                      </div>

                      <div className="mt-3 space-y-1 text-xs text-slate-600">
                        <p className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          Departure: <span className="font-medium text-slate-800">{b.date}</span>
                        </p>
                        <p>
                          Traveler: <span className="font-medium text-slate-800">{b.travelerName}</span>{' '}
                          ({b.adults}A{b.children > 0 ? `, ${b.children}C` : ''} • {b.cabin})
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                        <span className="text-sm font-bold text-slate-900">
                          {formatPrice(b.totalUSD, currency)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onCancelBooking(b.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
