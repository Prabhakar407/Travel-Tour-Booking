import { motion } from 'framer-motion';
import { ArrowRight, Clock, Globe, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DESTINATIONS } from '../data/destinations';
import { formatPrice } from '../utils/currency';

function CarouselCard({ pkg, currency }) {
  return (
    <Link
      to={`/book?package=${pkg.id}&type=tour`}
      className="group flex w-64 shrink-0 flex-col overflow-hidden rounded-2xl border border-[#009890]/35 bg-[#073B3A] text-[#073B3A] shadow-lg transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#38BDF8] hover:shadow-[0_18px_38px_rgba(56,189,248,0.55)] sm:w-72 lg:w-80 qhd:w-[420px] uwqhd:w-[480px] uhd:w-[540px]"
    >
      <div className="relative h-48 overflow-hidden bg-[#073B3A] sm:h-52 lg:h-40 qhd:h-[min(12.5vw,19.5svh)] qhd:min-h-40">
        <img
          src={pkg.image}
          alt={pkg.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full scale-[1.01] object-cover transition duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute top-3 left-3 hidden items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white lg:inline-flex ${
            pkg.scope === 'domestic' ? 'bg-[#009890]' : 'bg-[#073B3A]'
          }`}
        >
          {pkg.scope === 'domestic' ? (
            <MapPin className="h-3 w-3" />
          ) : (
            <Globe className="h-3 w-3" />
          )}
          {pkg.country}
        </span>
        <span className="absolute right-3 bottom-3 hidden items-center gap-1 rounded-full bg-[#073B3A]/85 px-2.5 py-0.5 text-[11px] font-bold text-[#F2DEB6] lg:inline-flex">
          <Star className="h-3 w-3 fill-[#FC6042] text-[#FC6042]" />
          {pkg.rating}
        </span>
      </div>

      {/* < laptop: Guided Tour Pass + title + days/nights + INR price only, compact text area */}
      <div className="flex flex-1 flex-col bg-[#E9F6F6] px-3 py-1.5 lg:hidden">
        <span className="w-fit rounded-md bg-[#F2DEB6] px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#073B3A] uppercase">
          Guided Tour Pass
        </span>
        <h3 className="mt-1 line-clamp-1 font-serif text-sm font-bold leading-snug text-[#073B3A]">
          {pkg.title}
        </h3>
        <div className="mt-1 flex items-center justify-between border-t border-[#073B3A]/10 pt-1">
          <span className="text-[11px] font-semibold text-[#009890]">{pkg.duration}</span>
          <span className="text-sm font-bold text-[#073B3A]">
            {formatPrice(pkg.priceUSD, 'INR')}
          </span>
        </div>
      </div>

      {/* laptop+: tighter white text area */}
      <div className="hidden flex-1 flex-col bg-[#E9F6F6] px-3.5 py-2.5 lg:flex qhd:px-4 qhd:py-3">
        <div className="flex items-center justify-between text-[11px] font-semibold text-[#009890] qhd:text-xs">
          <span>{pkg.location}</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {pkg.duration}
          </span>
        </div>

        <h3 className="mt-1 line-clamp-1 font-serif text-lg font-bold text-[#073B3A] qhd:text-xl">
          {pkg.title}
        </h3>

        <div className="mt-2 flex items-center justify-between border-t border-[#073B3A]/10 pt-2 qhd:mt-3 qhd:pt-3">
          <span className="text-base font-bold text-[#073B3A] qhd:text-lg">
            {formatPrice(pkg.priceUSD, currency)}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-[#FC6042] px-3 py-1 text-[11px] font-bold text-white transition group-hover:bg-[#009890]">
            Book Tour
            <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function TourCarouselSection({ currency }) {
  const domesticTours = DESTINATIONS.filter((d) => d.scope === 'domestic');
  const internationalTours = DESTINATIONS.filter((d) => d.scope === 'international');

  // Repeat each half so one half always exceeds 2K/4K viewport widths and loops seamlessly at ±50%
  const domesticHalf = [...domesticTours, ...domesticTours];
  const internationalHalf = [...internationalTours, ...internationalTours];

  return (
    <section className="overflow-hidden bg-[#073B3A] pt-8 pb-16 text-[#E9F6F6] lg:pt-10 qhd:flex qhd:h-svh qhd:flex-col qhd:justify-center qhd:py-[2.5svh]">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-8 max-w-7xl px-4 sm:px-6 lg:px-8 qhd:mb-[2svh] qhd:w-full qhd:max-w-[92vw] qhd:px-6"
      >
        <h2 className="inline-block bg-gradient-to-r from-white via-[#00C1D4] to-[#F2DEB6] bg-clip-text font-serif text-3xl font-bold text-transparent sm:text-4xl qhd:text-[clamp(2rem,3.6svh,3.5rem)]">
          Featured Tour Packages
        </h2>
      </motion.div>

      {/* Row 1: Domestic Tours — Moving Left to Right */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mx-auto mb-3 flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 qhd:mb-[1svh] qhd:max-w-[92vw] qhd:px-6">
          <span className="inline-flex items-center gap-2 rounded-md bg-[#F2DEB6] px-3.5 py-1.5 text-xs font-bold text-[#073B3A]">
            <MapPin className="h-3.5 w-3.5 text-[#FC6042]" />
            Domestic Tours
          </span>
          <Link
            to="/domestic"
            className="text-xs font-semibold text-[#00C1D4] hover:underline"
          >
            View All Domestic →
          </Link>
        </div>

        <div className="relative overflow-hidden py-5 qhd:py-[2svh]">
          <div className="flex w-max will-change-transform animate-[marquee-ltr_42s_linear_infinite] [backface-visibility:hidden] hover:[animation-play-state:paused]">
            <div className="flex shrink-0 items-stretch gap-5 pr-5 qhd:gap-[24px] qhd:pr-[24px]">
              {domesticHalf.map((pkg, i) => (
                <CarouselCard key={`dom-a-${pkg.id}-${i}`} pkg={pkg} currency={currency} />
              ))}
            </div>
            <div
              className="flex shrink-0 items-stretch gap-5 pr-5 qhd:gap-[24px] qhd:pr-[24px]"
              aria-hidden="true"
            >
              {domesticHalf.map((pkg, i) => (
                <CarouselCard key={`dom-b-${pkg.id}-${i}`} pkg={pkg} currency={currency} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Row 2: International Tours — Moving Right to Left */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 qhd:mt-[1.5svh]"
      >
        <div className="mx-auto mb-3 flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 qhd:mb-[1svh] qhd:max-w-[92vw] qhd:px-6">
          <span className="inline-flex items-center gap-2 rounded-md bg-[#00C1D4] px-3.5 py-1.5 text-xs font-bold text-[#073B3A]">
            <Globe className="h-3.5 w-3.5 text-[#073B3A]" />
            International Tours
          </span>
          <Link
            to="/international"
            className="text-xs font-semibold text-[#F2DEB6] hover:underline"
          >
            View All International →
          </Link>
        </div>

        <div className="relative overflow-hidden py-5 qhd:py-[2svh]">
          <div className="flex w-max will-change-transform animate-[marquee-rtl_48s_linear_infinite] [backface-visibility:hidden] hover:[animation-play-state:paused]">
            <div className="flex shrink-0 items-stretch gap-5 pr-5 qhd:gap-[24px] qhd:pr-[24px]">
              {internationalHalf.map((pkg, i) => (
                <CarouselCard key={`intl-a-${pkg.id}-${i}`} pkg={pkg} currency={currency} />
              ))}
            </div>
            <div
              className="flex shrink-0 items-stretch gap-5 pr-5 qhd:gap-[24px] qhd:pr-[24px]"
              aria-hidden="true"
            >
              {internationalHalf.map((pkg, i) => (
                <CarouselCard key={`intl-b-${pkg.id}-${i}`} pkg={pkg} currency={currency} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
