import { motion, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';

const FLIGHT_PATH =
  'M 10 42 C 42 42, 62 66, 94 66 C 175 66, 216 30, 297 30 C 378 30, 419 66, 500 66 C 581 66, 622 30, 703 30 C 784 30, 825 66, 906 66 C 942 66, 966 48, 990 42';

const WAYPOINTS = [
  { id: 'pkg', x: 94, y: 66, label: 'Package' },
  { id: 'auto', x: 297, y: 30, label: 'Automobiles' },
  { id: 'hotel', x: 500, y: 66, label: 'Hotels' },
  { id: 'visa', x: 703, y: 30, label: 'Visa' },
  { id: 'ticket', x: 906, y: 66, label: 'Tickets' },
];

const FLIGHT_DURATION_MS = 3400;

export default function ServiceFlightPath({ reachedCount, onReachCountChange }) {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const progressPathRef = useRef(null);
  const planeRef = useRef(null);
  const hasCompletedRef = useRef(false);
  const elapsedRef = useRef(0);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });

  useEffect(() => {
    if (!isInView || hasCompletedRef.current) return undefined;

    const pathEl = pathRef.current;
    const progressEl = progressPathRef.current;
    const planeEl = planeRef.current;
    if (!pathEl || !progressEl || !planeEl) return undefined;

    const totalLen = pathEl.getTotalLength();
    progressEl.style.strokeDasharray = `${totalLen}`;

    let rafId = 0;
    const startTime = performance.now() - elapsedRef.current;
    let lastCount = -1;

    const updateFrame = (now) => {
      const elapsed = now - startTime;
      elapsedRef.current = elapsed;
      const rawT = Math.min(elapsed / FLIGHT_DURATION_MS, 1);
      // Smooth sine ease-in-out so the plane never stalls near the final cards
      const progress = 0.5 - 0.5 * Math.cos(Math.PI * rawT);

      const dist = progress * totalLen;
      const pt = pathEl.getPointAtLength(dist);
      const aheadPt = pathEl.getPointAtLength(Math.min(totalLen, dist + 2));
      const angle = (Math.atan2(aheadPt.y - pt.y, aheadPt.x - pt.x) * 180) / Math.PI;

      planeEl.setAttribute('transform', `translate(${pt.x}, ${pt.y}) rotate(${angle})`);
      planeEl.style.opacity = '1';
      progressEl.style.strokeDashoffset = `${totalLen - dist}`;

      let nextCount = 0;
      for (let i = 0; i < WAYPOINTS.length; i += 1) {
        if (pt.x >= WAYPOINTS[i].x - 4) {
          nextCount = i + 1;
        }
      }

      if (nextCount !== lastCount) {
        lastCount = nextCount;
        onReachCountChange(nextCount);
      }

      if (rawT < 1) {
        rafId = requestAnimationFrame(updateFrame);
      } else {
        hasCompletedRef.current = true;
        onReachCountChange(WAYPOINTS.length);
      }
    };

    rafId = requestAnimationFrame(updateFrame);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, onReachCountChange]);

  return (
    <div ref={containerRef} className="mt-4 select-none lg:mt-4 qhd:mt-[2.6svh] qhd:mb-0">
      <div className="relative mx-auto w-full">
        <svg
          viewBox="0 0 1000 108"
          className="h-20 w-full overflow-visible sm:h-24 lg:h-24 qhd:h-[11.5svh] qhd:w-full"
          aria-label="Animated flight route revealing all five travel services"
        >
          <defs>
            <linearGradient id="flightRouteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#009890" />
              <stop offset="50%" stopColor="#00C1D4" />
              <stop offset="100%" stopColor="#FC6042" />
            </linearGradient>
            <radialGradient id="beaconGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00C1D4" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#00C1D4" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="beaconRim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00C1D4" />
              <stop offset="100%" stopColor="#FC6042" />
            </linearGradient>
          </defs>

          {/* Base Dashed Flight Trajectory Starting Before Card 1 */}
          <path
            ref={pathRef}
            d={FLIGHT_PATH}
            fill="none"
            stroke="#009890"
            strokeOpacity="0.22"
            strokeWidth="2.5"
            strokeDasharray="7 7"
            strokeLinecap="round"
          />

          {/* Glowing Traveled Flight Path */}
          <path
            ref={progressPathRef}
            d={FLIGHT_PATH}
            fill="none"
            stroke="url(#flightRouteGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Luminous Pearl & Star Jewel Beacons */}
          {WAYPOINTS.map((wp, index) => {
            const reached = index < reachedCount;
            return (
              <g key={wp.id} transform={`translate(${wp.x}, ${wp.y})`}>
                {/* Soft Luminous Halo */}
                {reached && (
                  <motion.circle
                    initial={{ r: 8, opacity: 0 }}
                    animate={{ r: 22, opacity: 1 }}
                    transition={{ duration: 0.45 }}
                    fill="url(#beaconGlow)"
                  />
                )}

                {/* Expanding Pastel Ripple when Reached */}
                {reached && (
                  <motion.circle
                    initial={{ r: 8, opacity: 0.8 }}
                    animate={{ r: 25, opacity: 0 }}
                    transition={{ duration: 1.0, ease: 'easeOut' }}
                    fill="none"
                    stroke="#00C1D4"
                    strokeWidth="2"
                  />
                )}

                {/* Outer Frosted Pearl Ring */}
                <motion.circle
                  initial={false}
                  animate={{
                    r: reached ? 12 : 7,
                    fill: reached ? '#FFFFFF' : '#E9F6F6',
                    strokeOpacity: reached ? 1 : 0.45,
                  }}
                  transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                  stroke="url(#beaconRim)"
                  strokeWidth="2.5"
                />

                {/* Sparkling 4-Point Compass Star Jewel Inside */}
                <motion.path
                  d="M 0 -6 L 1.8 -1.8 L 6 0 L 1.8 1.8 L 0 6 L -1.8 1.8 L -6 0 L -1.8 -1.8 Z"
                  initial={false}
                  animate={{
                    scale: reached ? 1 : 0,
                    opacity: reached ? 1 : 0,
                    rotate: reached ? 0 : -45,
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                  fill="#FC6042"
                />

                <text
                  y="25"
                  textAnchor="middle"
                  className="fill-[#073B3A]/75 text-[10px] font-bold tracking-wide uppercase lg:hidden"
                >
                  {wp.label}
                </text>
              </g>
            );
          })}

          {/* Smoothly Banking Airplane Following the Curve */}
          <g ref={planeRef} style={{ opacity: 0 }}>
            <circle r="18" fill="#00C1D4" opacity="0.2" />
            <path
              d="M14 0 L3 -3 L-5 -13 L-9 -13 L-4 -3 L-11 -2 L-14 -6 L-17 -6 L-15 0 L-17 6 L-14 6 L-11 2 L-4 3 L-9 13 L-5 13 L3 3 Z"
              fill="#FC6042"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
