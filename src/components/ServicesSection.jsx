import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  CarFront,
  FileCheck2,
  PackageCheck,
  Ticket,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import automobilesImg from '../assets/Automobiles.jpg';
import hotelImg from '../assets/Hotel.jpg';
import packageImg from '../assets/Package.jpg';
import ticketImg from '../assets/Ticket.jpg';
import visaImg from '../assets/Visa.jpg';
import ServiceFlightPath from './ServiceFlightPath';

const SERVICES = [
  {
    title: 'Package Booking',
    icon: PackageCheck,
    image: packageImg,
    link: '/book?type=travel',
  },
  {
    title: 'Automobiles',
    icon: CarFront,
    image: automobilesImg,
    link: '/connect-us?service=Automobiles',
  },
  {
    title: 'Hotels',
    icon: Building2,
    image: hotelImg,
    link: '/connect-us?service=Hotels',
  },
  {
    title: 'Visa',
    icon: FileCheck2,
    image: visaImg,
    link: '/connect-us?service=Visa',
  },
  {
    title: 'Ticket Booking',
    icon: Ticket,
    image: ticketImg,
    link: '/connect-us?service=Ticket+Booking',
  },
];

function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <Link
      to={service.link}
      className="group relative block h-48 overflow-hidden rounded-2xl border-2 border-[#38BDF8] bg-[#073B3A] shadow-lg transition hover:-translate-y-1.5 hover:border-[#00C1D4] hover:shadow-[0_20px_45px_rgba(56,189,248,0.55)] sm:h-56 lg:h-[48svh] lg:max-h-96 lg:rounded-3xl qhd:h-[24svh] qhd:max-h-none"
    >
      <img
        src={service.image}
        alt={service.title}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#073B3A] via-[#073B3A]/20 to-transparent" />

      <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#E9F6F6]/90 text-[#073B3A] backdrop-blur-xs transition group-hover:bg-[#FC6042] group-hover:text-white lg:top-3.5 lg:right-3.5 lg:h-9 lg:w-9">
        <ArrowUpRight className="h-4 w-4" />
      </div>

      <div className="absolute right-3 bottom-3 left-3 flex items-center gap-2 lg:right-4 lg:bottom-4 lg:left-4 lg:gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#009890] text-white shadow-md transition group-hover:bg-[#00C1D4] group-hover:text-[#073B3A] lg:h-10 lg:w-10 lg:rounded-xl">
          <Icon className="h-4 w-4 lg:h-5 lg:w-5" />
        </span>
        <h3 className="font-serif text-sm font-bold text-white sm:text-base lg:text-lg qhd:text-xl">
          {service.title}
        </h3>
      </div>
    </Link>
  );
}

export default function ServicesSection() {
  const [reachedCount, setReachedCount] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  return (
    <section className="border-y border-[#009890]/15 bg-[#F2DEB6]/45 pt-5 pb-10 lg:flex lg:h-svh lg:flex-col lg:justify-start lg:pt-5 lg:pb-4 qhd:h-[50svh] qhd:justify-start qhd:overflow-hidden qhd:pt-[0.6svh] qhd:pb-[0.8svh]">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-6 lg:px-8 min-[1600px]:max-w-[92rem] qhd:max-w-[92vw] qhd:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center sm:text-left"
        >
          <h2 className="inline-block bg-gradient-to-r from-[#073B3A] via-[#009890] to-[#00C1D4] bg-clip-text font-serif text-3xl font-bold text-transparent sm:text-4xl qhd:text-[clamp(2rem,3.6svh,3.75rem)] qhd:leading-tight">
            Services We Provide
          </h2>
        </motion.div>

        {/* < laptop: smooth staggered transition cards without airplane; tablet (sm..md): Visa & Ticket Booking centered below 3 cards */}
        {!isDesktop ? (
          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-6 sm:gap-4">
            {SERVICES.map((service, idx) => {
              let spanClass = 'sm:col-span-2';
              if (idx === 3) spanClass = 'sm:col-start-2 sm:col-span-2';
              if (idx === 4) spanClass = 'col-span-2 sm:col-start-4 sm:col-span-2';
              return (
                <motion.div
                  key={`${service.title}-mobile`}
                  initial={{ opacity: 0, y: 24, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                  className={spanClass}
                >
                  <ServiceCard service={service} />
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="lg:my-auto qhd:my-0 qhd:mt-[2.8svh]">
            {/* laptop+ & 2K+: auto-scaled 5-card grid revealed sequentially by airplane */}
            <div className="grid grid-cols-5 gap-5 lg:mb-0 qhd:my-0 qhd:gap-[1.6vw]">
              {SERVICES.map((service, idx) => {
                const isRevealed = idx < reachedCount;
                return (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 24, scale: 0.94 }}
                    animate={
                      isRevealed
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 24, scale: 0.94 }
                    }
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className={isRevealed ? 'pointer-events-auto' : 'pointer-events-none'}
                  >
                    <ServiceCard service={service} />
                  </motion.div>
                );
              })}
            </div>

            <ServiceFlightPath
              reachedCount={reachedCount}
              onReachCountChange={setReachedCount}
            />
          </div>
        )}
      </div>
    </section>
  );
}
