import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  FileCheck2,
  Globe2,
  Plane,
  Shield,
  Sparkles,
  Star,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import TypewriterText from '../components/TypewriterText';
import { DESTINATIONS } from '../data/destinations';
import { formatPrice } from '../utils/currency';

const CONTINENTS = ['All', 'Europe', 'Southeast Asia', 'East Asia', 'Middle East'];

export default function InternationalPage({ currency }) {
  const [continent, setContinent] = useState('All');

  const internationalPackages = DESTINATIONS.filter((d) => d.scope === 'international');
  const visiblePackages =
    continent === 'All'
      ? internationalPackages
      : internationalPackages.filter((d) => d.continent === continent);

  const spotlight = visiblePackages[0];
  const remaining = visiblePackages.slice(1);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.975 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.015 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#073B3A] text-[#E9F6F6]"
    >
      {/* Deep Ocean Teal International Place Hero */}
      <section className="relative flex min-h-[calc(100svh-4.1rem)] flex-col justify-center overflow-hidden border-b border-[#009890]/30 sm:min-h-[calc(100svh-4.35rem)] lg:h-[calc(100svh-4.35rem)] qhd:block qhd:h-auto qhd:min-h-0">
        <motion.div
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.8 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#073B3A]/75 via-[#073B3A]/40 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12 qhd:max-w-[92vw] qhd:py-[4.25rem]">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <span className="inline-flex items-center gap-2 rounded-lg border border-[#00C1D4]/40 bg-[#073B3A]/75 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-[#00C1D4] uppercase backdrop-blur-sm">
                <Globe2 className="h-3.5 w-3.5" />
                International Voyages & Guided Tours
              </span>

              <h1 className="mt-5 font-serif text-4xl leading-tight font-bold text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
                Beyond Borders.{' '}
                <TypewriterText
                  text="First-Class Horizons."
                  className="block text-[#F2DEB6]"
                />
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E9F6F6]/95">
                Global itineraries engineered with return airfare, fast-track visa concierge,
                scenic rail passes, and handpicked 4-to-5 star international stays.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/book?scope=international&type=tour"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FC6042] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#e55034]"
                >
                  Book International Tour
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href="#international-voyages"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/50 bg-[#073B3A]/75 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#00C1D4] hover:bg-[#00C1D4] hover:text-[#073B3A]"
                >
                  Explore Destinations
                </a>
              </div>
            </motion.div>

            {/* Passport & Visa Readiness Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="grid grid-cols-3 gap-4 rounded-2xl border border-[#00C1D4]/35 bg-[#073B3A]/85 p-5 shadow-2xl backdrop-blur-md sm:mx-auto sm:w-1/2 sm:gap-3 sm:p-4 lg:mx-0 lg:w-auto lg:gap-6 lg:p-6"
            >
              <div>
                <div className="flex items-center gap-2">
                  <FileCheck2 className="h-5 w-5 shrink-0 text-[#00C1D4]" />
                  <p className="text-lg font-bold text-white">98.6%</p>
                </div>
                <p className="mt-1 text-[11px] text-[#F2DEB6]">Visa Approval</p>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <Plane className="h-5 w-5 shrink-0 text-[#FC6042]" />
                  <p className="text-lg font-bold text-white">45+</p>
                </div>
                <p className="mt-1 text-[11px] text-[#F2DEB6]">Countries</p>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 shrink-0 text-[#009890]" />
                  <p className="text-lg font-bold text-white">Insured</p>
                </div>
                <p className="mt-1 text-[11px] text-[#F2DEB6]">Global Cover</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bento & Asymmetric Dark Showcase */}
      <section
        id="international-voyages"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 qhd:max-w-[92vw] qhd:px-6 qhd:pt-7 qhd:pb-14"
      >
        {/* Continent Tabs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 qhd:mb-5"
        >
          <div>
            <h2 className="font-serif text-3xl font-bold text-white">
              Curated Global Itineraries
            </h2>
            <p className="mt-1 text-sm text-[#E9F6F6]/70">
              Filter by continent to explore international travel and guided tour packages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CONTINENTS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setContinent(item)}
                className={`rounded-lg px-4 py-2 text-xs font-bold tracking-wide transition cursor-pointer ${
                  continent === item
                    ? 'bg-[#00C1D4] text-[#073B3A] shadow-lg shadow-[#00C1D4]/25'
                    : 'border border-[#E9F6F6]/20 bg-white/5 text-[#E9F6F6] hover:bg-[#009890]/35'
                }`}
              >
                {item === 'All' ? 'All Continents' : item}
              </button>
            ))}
          </div>
        </motion.div>
        {spotlight && (
          <motion.div
            key={spotlight.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-3xl border border-[#00C1D4]/30 bg-gradient-to-br from-[#073B3A] via-[#052e2d] to-[#009890]/30 shadow-2xl transition-shadow duration-300 hover:shadow-[0_20px_45px_rgba(56,189,248,0.55)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative h-56 sm:h-52 lg:col-span-7 lg:h-auto lg:min-h-[20rem] qhd:min-h-[36svh]">
                <img
                  src={spotlight.image}
                  alt={spotlight.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#073B3A] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#073B3A]" />
                <div className="absolute top-5 left-5 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2DEB6] px-3 py-1 text-xs font-bold text-[#073B3A]">
                    <Sparkles className="h-3.5 w-3.5 text-[#FC6042]" />
                    Flagship Spotlight
                  </span>
                  <span className="rounded-full bg-[#073B3A]/85 px-3 py-1 text-xs font-semibold text-[#00C1D4] backdrop-blur-md">
                    {spotlight.visaType}
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-5 lg:col-span-5 lg:p-6">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#E9F6F6]/75">
                    <span className="font-semibold tracking-wider text-[#00C1D4] uppercase">
                      {spotlight.continent} • {spotlight.country}
                    </span>
                    <span className="flex items-center gap-1 font-bold text-[#F2DEB6]">
                      <Star className="h-3.5 w-3.5 fill-[#FC6042] text-[#FC6042]" />
                      {spotlight.rating} ({spotlight.reviews})
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-serif text-3xl font-bold text-white sm:mt-1.5 sm:text-2xl lg:mt-2 lg:text-3xl">
                    {spotlight.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#E9F6F6]/70">
                    {spotlight.location} • {spotlight.duration}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#E9F6F6]/85 sm:mt-2 lg:mt-2.5">
                    {spotlight.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 sm:mt-3 lg:mt-3">
                    {spotlight.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-lg border border-[#00C1D4]/25 bg-[#009890]/20 px-2.5 py-1 text-xs text-[#E9F6F6]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-[#E9F6F6]/15 pt-4 sm:mt-4 sm:pt-3 lg:mt-4 lg:pt-3.5">
                  <div>
                    <p className="text-[11px] font-semibold text-[#F2DEB6] uppercase">
                      Flights + Stays + Visa Concierge
                    </p>
                    <p className="mt-0.5 text-3xl font-bold text-white sm:text-2xl lg:text-3xl">
                      {formatPrice(spotlight.priceUSD, currency)}
                      <span className="text-xs font-normal text-[#E9F6F6]/70"> / person</span>
                    </p>
                  </div>

                  <div className="mt-4 mx-auto inline-grid w-fit max-w-full grid-cols-2 gap-2.5 sm:mt-3 lg:mx-0 lg:mt-3.5">
                    <Link
                      to={`/book?package=${spotlight.id}&type=travel`}
                      className="flex items-center justify-center gap-1.5 rounded-lg bg-[#FC6042] px-3.5 py-2.5 text-xs font-bold whitespace-nowrap text-white transition hover:bg-[#e55034] sm:px-4"
                    >
                      Book Travel Package
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to={`/book?package=${spotlight.id}&type=tour`}
                      className="flex items-center justify-center gap-1.5 rounded-lg border border-[#00C1D4]/40 bg-[#009890]/25 px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap text-white transition hover:bg-[#00C1D4] hover:text-[#073B3A] sm:px-4"
                    >
                      Book Guided Tour
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 2-Column Dark Glass Bento Grid */}
        {remaining.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 qhd:mt-7 qhd:gap-x-24 qhd:gap-y-10">
            {remaining.map((pkg, idx) => (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.48, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#009890]/35 bg-[#052e2d] transition duration-300 hover:border-[#38BDF8] hover:shadow-[0_20px_45px_rgba(56,189,248,0.55)]"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#052e2d] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#073B3A]/85 px-3 py-1 text-xs font-semibold text-[#00C1D4] backdrop-blur-md">
                      {pkg.continent}
                    </span>
                    <span className="rounded-full bg-[#F2DEB6] px-3 py-1 text-xs font-bold text-[#073B3A]">
                      {pkg.visaType}
                    </span>
                  </div>
                  <div className="absolute right-4 bottom-3 flex items-center gap-1 rounded-full bg-[#073B3A]/85 px-2.5 py-1 text-xs font-semibold text-[#F2DEB6]">
                    <Star className="h-3.5 w-3.5 fill-[#FC6042] text-[#FC6042]" />
                    {pkg.rating}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs text-[#E9F6F6]/70">
                    <span>
                      {pkg.location}, {pkg.country}
                    </span>
                    <span className="flex items-center gap-1 text-[#00C1D4]">
                      <Clock className="h-3.5 w-3.5" />
                      {pkg.duration}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-bold text-white">{pkg.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#E9F6F6]/80">
                    {pkg.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pkg.inclusions.slice(0, 3).map((inc) => (
                      <span
                        key={inc}
                        className="rounded-md border border-[#009890]/35 bg-[#009890]/15 px-2.5 py-1 text-[11px] text-[#E9F6F6]"
                      >
                        {inc}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-col gap-4 border-t border-[#E9F6F6]/15 pt-5 mt-6 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-[11px] text-[#F2DEB6] uppercase">Package Fare</p>
                      <p className="text-2xl font-bold text-white">
                        {formatPrice(pkg.priceUSD, currency)}
                        <span className="text-xs font-normal text-[#E9F6F6]/70"> / person</span>
                      </p>
                    </div>

                    <div className="flex justify-center gap-2 lg:justify-end">
                      <Link
                        to={`/book?package=${pkg.id}&type=travel`}
                        className="rounded-lg bg-[#FC6042] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#e55034]"
                      >
                        Travel Pkg
                      </Link>
                      <Link
                        to={`/book?package=${pkg.id}&type=tour`}
                        className="rounded-lg border border-[#00C1D4]/40 bg-[#009890]/25 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#00C1D4] hover:text-[#073B3A]"
                      >
                        Tour Pkg
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </motion.div>
  );
}
