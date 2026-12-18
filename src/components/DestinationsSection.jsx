import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Globe, MapPin, Search, SlidersHorizontal, Star, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/destinations';
import { formatPrice } from '../utils/currency';

export default function DestinationsSection({
  destinations,
  scope,
  setScope,
  category,
  setCategory,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  currency,
  onSelectDestination,
}) {
  const scopeOptions = [
    { id: 'all', label: 'All Trips' },
    { id: 'domestic', label: 'Domestic (India)' },
    { id: 'international', label: 'International' },
  ];

  return (
    <section id="destinations" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-bold tracking-widest text-teal-600 uppercase">
            Curated Travel Packages
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            Domestic & International Getaways
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Transparent pricing with handpicked stays, private transfers, and instant booking
            confirmation.
          </p>
        </div>

        <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1">
          {scopeOptions.map((opt) => {
            const isActive = scope === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setScope(opt.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                  isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="scopeTabPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-slate-900 shadow-sm"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                category === cat
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-teal-500 focus-within:bg-white">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by city or country..."
              className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none sm:w-48"
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
            <SlidersHorizontal className="h-4 w-4 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-sm font-medium text-slate-700 focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {destinations.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-lg font-semibold text-slate-800">No matching packages found</p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your search query or switching between Domestic and International tabs.
          </p>
          <button
            type="button"
            onClick={() => {
              setScope('all');
              setCategory('All');
              setSearchQuery('');
            }}
            className="mt-4 rounded-full bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-700 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div layout className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {destinations.map((dest) => (
              <motion.article
                key={dest.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden bg-slate-200">
                  <img
                    src={dest.image}
                    alt={dest.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />

                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-white backdrop-blur-md ${
                        dest.scope === 'domestic' ? 'bg-teal-600/90' : 'bg-indigo-600/90'
                      }`}
                    >
                      {dest.scope === 'domestic' ? (
                        <MapPin className="h-3 w-3" />
                      ) : (
                        <Globe className="h-3 w-3" />
                      )}
                      {dest.scope === 'domestic' ? 'Domestic' : 'International'}
                    </span>
                    <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-800 backdrop-blur-md">
                      {dest.category}
                    </span>
                  </div>

                  <div className="absolute right-3.5 bottom-3.5 flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span>{dest.rating}</span>
                    <span className="text-slate-300">({dest.reviews})</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                    <span>
                      {dest.location} • {dest.country}
                    </span>
                    <span className="flex items-center gap-1 text-slate-600">
                      <Clock className="h-3.5 w-3.5 text-teal-600" />
                      {dest.duration}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl font-bold text-slate-900">
                    {dest.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {dest.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {dest.highlights.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 mt-5">
                    <div>
                      <p className="text-[11px] font-medium text-slate-400 uppercase">
                        Starting from
                      </p>
                      <p className="text-xl font-bold text-slate-900">
                        {formatPrice(dest.priceUSD, currency)}
                        <span className="text-xs font-normal text-slate-500"> / person</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectDestination(dest)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-600 cursor-pointer"
                    >
                      Book Now
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
