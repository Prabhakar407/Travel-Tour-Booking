import { motion } from 'framer-motion';
import {
  Briefcase,
  Compass,
  Globe,
  MapPin,
  Menu,
  MessageSquare,
  Plane,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/domestic', label: 'Domestic', icon: MapPin },
  { to: '/international', label: 'International', icon: Globe },
  { to: '/why-us', label: 'Why Us', icon: ShieldCheck },
  { to: '/connect-us', label: 'Connect Us', icon: MessageSquare },
  { to: '/book', label: 'Book Package', icon: Plane },
];

export default function Navbar({
  currency,
  setCurrency,
  bookingsCount,
  onOpenBookings,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="sticky top-0 z-40 border-b border-[#009890]/30 bg-[#073B3A]/95 text-[#E9F6F6] backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8 qhd:h-[4.25rem] qhd:max-w-[92vw] qhd:px-6 qhd:py-0">
        <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#009890] to-[#00C1D4] text-white shadow-md">
            <Compass className="h-5 w-5" />
          </span>
          <div>
            <span className="font-serif text-xl font-bold tracking-tight text-white">
              Wander<span className="text-[#00C1D4]">Luxe</span>
            </span>
            <p className="text-[10px] font-semibold tracking-wider text-[#F2DEB6] uppercase">
              Domestic & Global Travel
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1.5 text-sm font-medium lg:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isBook = item.to === '/book';
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 transition ${
                    isBook
                      ? isActive
                        ? 'bg-[#FC6042] text-white shadow-md'
                        : 'bg-[#FC6042] text-white hover:bg-[#e55034]'
                      : isActive
                        ? 'bg-[#009890] text-white shadow-sm'
                        : 'text-[#E9F6F6]/85 hover:bg-[#009890]/30 hover:text-white'
                  }`
                }
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="flex items-center rounded-lg border border-[#009890]/50 bg-[#073B3A] p-0.5 text-xs font-semibold">
            {['USD', 'INR'].map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={`rounded-md px-3 py-1 transition cursor-pointer ${
                  currency === curr
                    ? 'bg-[#F2DEB6] text-[#073B3A] shadow-sm'
                    : 'text-[#E9F6F6]/75 hover:text-white'
                }`}
              >
                {curr === 'USD' ? '$ USD' : '₹ INR'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenBookings}
            className="relative flex items-center gap-2 rounded-lg border border-[#00C1D4]/40 bg-[#009890]/25 px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#009890] cursor-pointer"
          >
            <Briefcase className="h-4 w-4 text-[#00C1D4]" />
            <span>My Trips</span>
            {bookingsCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FC6042] px-1.5 text-xs font-bold text-white">
                {bookingsCount}
              </span>
            )}
          </button>
        </div>

        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg p-2 text-[#E9F6F6] hover:bg-[#009890]/30 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="absolute top-full right-4 mt-2 w-64 max-w-[85vw] rounded-2xl border border-[#009890]/40 bg-[#073B3A] px-4 py-4 shadow-2xl lg:hidden">
          <div className="flex flex-col gap-2 text-sm font-medium text-[#E9F6F6]">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-lg px-3 py-2.5 ${
                      isActive ? 'bg-[#009890] text-white' : 'hover:bg-[#009890]/25'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 text-[#00C1D4]" />
                  {item.label}
                </NavLink>
              );
            })}

            <div className="mt-2 flex items-center justify-between border-t border-[#009890]/30 pt-3">
              <div className="flex items-center rounded-lg border border-[#009890]/50 bg-[#073B3A] p-0.5 text-xs font-semibold">
                {['USD', 'INR'].map((curr) => (
                  <button
                    key={curr}
                    type="button"
                    onClick={() => setCurrency(curr)}
                    className={`rounded-md px-3 py-1 ${
                      currency === curr ? 'bg-[#F2DEB6] text-[#073B3A]' : 'text-[#E9F6F6]/75'
                    }`}
                  >
                    {curr === 'USD' ? '$ USD' : '₹ INR'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBookings();
                }}
                className="flex items-center gap-1.5 rounded-lg bg-[#FC6042] px-4 py-2 text-xs font-bold text-white"
              >
                <Briefcase className="h-3.5 w-3.5" />
                My Trips ({bookingsCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.header>
  );
}
