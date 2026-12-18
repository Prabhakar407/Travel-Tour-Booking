import { AnimatePresence } from 'framer-motion';
import { Suspense, lazy, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import BookingsDrawer from './components/BookingsDrawer';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';

const DomesticPage = lazy(() => import('./pages/DomesticPage'));
const InternationalPage = lazy(() => import('./pages/InternationalPage'));
const WhyUsPage = lazy(() => import('./pages/WhyUsPage'));
const ConnectUsPage = lazy(() => import('./pages/ConnectUsPage'));
const BookingPage = lazy(() => import('./pages/BookingPage'));

const STORAGE_KEY = 'wanderluxe_bookings_v1';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const [currency, setCurrency] = useState('USD');
  const [bookingsDrawerOpen, setBookingsDrawerOpen] = useState(false);

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [bookings]);

  const handleConfirmBooking = (bookingRecord) => {
    setBookings((prev) => [bookingRecord, ...prev]);
  };

  const handleCancelBooking = (bookingId) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  return (
    <div className="min-h-screen bg-[#E9F6F6] text-[#073B3A]">
      <ScrollToTop />

      <Navbar
        currency={currency}
        setCurrency={setCurrency}
        bookingsCount={bookings.length}
        onOpenBookings={() => setBookingsDrawerOpen(true)}
      />

      <main>
        <Suspense fallback={<div className="min-h-screen bg-[#E9F6F6]" />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage currency={currency} />} />
              <Route path="/domestic" element={<DomesticPage currency={currency} />} />
              <Route path="/international" element={<InternationalPage currency={currency} />} />
              <Route path="/why-us" element={<WhyUsPage />} />
              <Route path="/connect-us" element={<ConnectUsPage />} />
              <Route
                path="/book"
                element={
                  <BookingPage
                    currency={currency}
                    defaultDate=""
                    defaultTravelers={2}
                    onConfirmBooking={handleConfirmBooking}
                    onOpenBookings={() => setBookingsDrawerOpen(true)}
                  />
                }
              />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />

      <BookingsDrawer
        isOpen={bookingsDrawerOpen}
        onClose={() => setBookingsDrawerOpen(false)}
        bookings={bookings}
        currency={currency}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
}
