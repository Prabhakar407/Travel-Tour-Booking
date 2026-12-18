import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronUp,
  Compass,
  MapPin,
  Mountain,
  Star,
  Train,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import hero2Img from '../assets/Hero2.jpg';
import hero4Img from '../assets/Hero4.jpg';
import TypewriterText from '../components/TypewriterText';
import { DESTINATIONS } from '../data/destinations';
import { formatPrice } from '../utils/currency';

const REGIONS = ['All Regions', 'Himalayas', 'South India', 'Coastal', 'Royal Heritage'];

export default function DomesticPage({ currency }) {
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [expandedItinerary, setExpandedItinerary] = useState(null);

  const domesticPackages = DESTINATIONS.filter((d) => d.scope === 'domestic');
  const visiblePackages =
    selectedRegion === 'All Regions'
      ? domesticPackages
      : domesticPackages.filter((d) => d.region === selectedRegion);

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
      className="min-h-screen overflow-x-clip bg-[#F2DEB6]/35 text-[#073B3A]"
    >
      {/* Editorial Split Hero — Sandy Beige & Sea Glass Green Aesthetic */}
      <section className="relative flex min-h-[calc(100svh-4.1rem)] items-center overflow-hidden border-b border-[#009890]/20 bg-gradient-to-br from-[#F2DEB6]/70 via-[#E9F6F6] to-white sm:min-h-[calc(100svh-4.35rem)] lg:h-[calc(100svh-4.35rem)] qhd:block qhd:h-auto qhd:min-h-0">
        {/* Tablet (sm..md): 3 background images stacked vertically, each taking 1/3 screen height */}
        <div className="pointer-events-none absolute inset-0 hidden flex-col sm:flex lg:hidden">
          {[
            {
              src: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80',
              alt: 'Ladakh Mountains',
            },
            {
              src: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
              alt: 'Kerala Backwaters',
            },
            {
              src: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
              alt: 'Rajasthan Palace',
            },
          ].map((img) => (
            <div key={img.alt} className="h-1/3 w-full flex-1 overflow-hidden">
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover opacity-45"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF5EE]/70 via-[#E9F6F6]/60 to-[#F2DEB6]/75" />
        </div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-6 qhd:max-w-[92vw] qhd:py-20">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="text-center lg:col-span-6 lg:text-left"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#073B3A] px-3.5 py-1 text-xs font-bold tracking-wider text-[#F2DEB6] uppercase">
              <Mountain className="h-3.5 w-3.5 text-[#00C1D4]" />
              Domestic India Collection
            </span>

            <h1 className="mt-5 font-serif text-4xl leading-tight font-bold text-[#073B3A] sm:text-5xl">
              Soulful Journeys Across{' '}
              <TypewriterText text="Incredible India" className="italic text-[#009890]" />
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#073B3A]/80 sm:text-[#042423] lg:mx-0 lg:text-[#073B3A]/80">
              From high-altitude Ladakhi passes and serene Kerala houseboats to royal Rajasthani
              havelis and sun-drenched Goan shores—crafted with local insiders and chauffeur-driven
              comfort.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link
                to="/book?scope=domestic&type=tour"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FC6042] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#FC6042]/25 transition hover:bg-[#e55034]"
              >
                Book Custom India Tour
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#domestic-circuits"
                className="inline-flex items-center gap-2 rounded-lg border border-[#009890]/35 bg-white px-5 py-3 text-sm font-semibold text-[#073B3A] transition hover:border-[#00C1D4]"
              >
                Explore Circuits
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#073B3A]/15 pt-6">
              <div>
                <p className="font-serif text-2xl font-bold text-[#009890]">28 States</p>
                <p className="text-xs text-[#073B3A]/70 sm:font-medium sm:text-[#042423] lg:font-normal lg:text-[#073B3A]/70">Curated local guides</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#073B3A]">100%</p>
                <p className="text-xs text-[#073B3A]/70 sm:font-medium sm:text-[#042423] lg:font-normal lg:text-[#073B3A]/70">Verified boutique stays</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#FC6042]">0 Fees</p>
                <p className="text-xs text-[#073B3A]/70 sm:font-medium sm:text-[#042423] lg:font-normal lg:text-[#073B3A]/70">Flexible date shifts</p>
              </div>
            </div>
          </motion.div>

          {/* Desktop (lg+): original 2-column collage */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden gap-4 lg:col-span-6 lg:grid lg:grid-cols-2 qhd:gap-6"
          >
            <div className="space-y-4">
              <div className="overflow-hidden rounded-3xl bg-[#073B3A]/10 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80"
                  alt="Ladakh Mountains"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = hero2Img;
                  }}
                  className="h-60 w-full object-cover"
                />
              </div>
              <div className="rounded-2xl border border-[#009890]/20 bg-white p-4 shadow-sm">
                <p className="text-xs font-bold text-[#FC6042] uppercase">Himalayan Circuit</p>
                <p className="mt-1 font-serif text-lg font-bold text-[#073B3A]">
                  Ladakh Mountain Passes & Lakes
                </p>
                <p className="mt-0.5 text-xs text-[#073B3A]/65">Leh, Nubra & Pangong • 6 Days</p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl bg-[#073B3A] p-4 text-white shadow-lg">
                <Compass className="h-6 w-6 text-[#00C1D4]" />
                <p className="mt-2 font-serif text-lg font-bold">Rajasthan Royal Palaces</p>
                <p className="mt-1 text-xs text-[#E9F6F6]/80">
                  Restored heritage havelis, forts & lakeside stays in Jaipur and Udaipur.
                </p>
              </div>
              <div className="overflow-hidden rounded-3xl bg-[#073B3A]/10 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80"
                  alt="Rajasthan Palace"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = hero4Img;
                  }}
                  className="h-60 w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Regional Filter & Horizontal Split Landscape Cards */}
      <section
        id="domestic-circuits"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 qhd:max-w-[92vw] qhd:px-6"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <motion.div
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
          >
            <h2 className="font-serif text-3xl font-bold text-[#073B3A]">
              Signature Domestic Circuits
            </h2>
            <p className="mt-1 text-sm text-[#073B3A]/75">
              Filter by Indian region and inspect day-by-day routes before booking.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.25, 1, 0.5, 1] }}
            className="flex flex-wrap gap-2"
          >
            {REGIONS.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition cursor-pointer ${
                  selectedRegion === region
                    ? 'bg-[#009890] text-white shadow-sm'
                    : 'border border-[#009890]/25 bg-white text-[#073B3A] hover:border-[#00C1D4]'
                }`}
              >
                {region}
              </button>
            ))}
          </motion.div>
        </div>

        <div className="mt-10 space-y-8 qhd:grid qhd:grid-cols-2 qhd:items-start qhd:gap-x-32 qhd:gap-y-10 qhd:space-y-0">
          {visiblePackages.map((pkg, index) => {
            const isExpanded = expandedItinerary === pkg.id;
            return (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -18 : 18, y: 12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.25, 1, 0.5, 1] }}
                className="overflow-hidden rounded-3xl border border-[#009890]/20 bg-white shadow-sm transition duration-300 hover:shadow-[0_20px_45px_rgba(56,189,248,0.55)] qhd:mx-auto qhd:w-full qhd:max-w-[38vw]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 qhd:grid-cols-1">
                  <div className="relative h-64 sm:h-72 lg:col-span-5 lg:h-auto lg:min-h-80 qhd:col-span-1 qhd:h-48 qhd:min-h-0">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover lg:absolute lg:inset-0 qhd:static"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="rounded-full bg-[#073B3A]/90 px-3 py-1 text-xs font-semibold text-[#F2DEB6] backdrop-blur-xs">
                        {pkg.region}
                      </span>
                      <span className="rounded-full bg-[#E9F6F6] px-3 py-1 text-xs font-semibold text-[#073B3A]">
                        {pkg.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 qhd:col-span-1 qhd:p-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#073B3A]/70">
                        <span className="flex items-center gap-1.5 font-semibold text-[#009890]">
                          <MapPin className="h-4 w-4" />
                          {pkg.location}, India
                        </span>
                        <span className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {pkg.duration}
                          </span>
                          <span className="flex items-center gap-1 font-bold text-[#073B3A]">
                            <Star className="h-3.5 w-3.5 fill-[#FC6042] text-[#FC6042]" />
                            {pkg.rating} ({pkg.reviews})
                          </span>
                        </span>
                      </div>

                      <h3 className="mt-2 font-serif text-2xl font-bold text-[#073B3A] sm:text-3xl qhd:text-2xl">
                        {pkg.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#073B3A]/80 qhd:mt-2 qhd:text-xs">
                        {pkg.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#073B3A]/10 pt-5 qhd:mt-4 qhd:pt-3.5">
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                          <p className="text-[11px] font-semibold tracking-wider text-[#073B3A]/55 uppercase">
                            All-Inclusive Domestic Price
                          </p>
                          <p className="text-2xl font-bold text-[#073B3A]">
                            {formatPrice(pkg.priceUSD, currency)}
                            <span className="text-xs font-normal text-[#073B3A]/60"> / person</span>
                          </p>
                        </div>

                        <div className="flex flex-col items-center gap-2.5">
                          <div className="flex flex-wrap items-center justify-center gap-2.5">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedItinerary(isExpanded ? null : pkg.id)
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#009890]/30 bg-[#E9F6F6] px-4 py-2.5 text-xs font-semibold text-[#073B3A] transition hover:border-[#00C1D4] cursor-pointer"
                            >
                              {isExpanded ? (
                                <>
                                  Hide Route <ChevronUp className="h-4 w-4" />
                                </>
                              ) : (
                                <>
                                  Day-by-Day Route <ChevronDown className="h-4 w-4" />
                                </>
                              )}
                            </button>

                            <Link
                              to={`/book?package=${pkg.id}&type=travel`}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#009890] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#073B3A]"
                            >
                              Book Travel Package
                            </Link>
                          </div>

                          <Link
                            to={`/book?package=${pkg.id}&type=tour`}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#FC6042] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#e55034]"
                          >
                            Book Guided Tour
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>

                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-4 rounded-2xl border border-[#009890]/20 bg-[#E9F6F6] p-4"
                        >
                          <p className="text-xs font-bold tracking-wider text-[#073B3A] uppercase">
                            Circuit Itinerary
                          </p>
                          <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {pkg.itinerary.map((day) => (
                              <li key={day} className="text-xs leading-relaxed text-[#073B3A]/85">
                                {day}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Custom Domestic Rail & Road Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
          className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#073B3A] p-8 text-white lg:flex-row lg:items-center sm:p-10"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#009890]/30 text-[#00C1D4]">
              <Train className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold">
                Planning a Custom Family or Group Domestic Trip?
              </h3>
              <p className="mt-1 max-w-xl text-sm text-[#E9F6F6]/80">
                Combine domestic flights, luxury trains, or private vehicles with curated guides
                tailored to your dates.
              </p>
            </div>
          </div>
          <Link
            to="/book?scope=domestic&type=tour"
            className="shrink-0 self-center rounded-lg bg-[#FC6042] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#e55034] lg:self-auto"
          >
            Start Custom Booking
          </Link>
        </motion.div>
      </section>
    </motion.div>
  );
}
