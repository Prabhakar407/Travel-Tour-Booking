import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function TypewriterText({
  text,
  className = '',
  speedMs = 55,
  startDelayMs = 350,
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let intervalId = null;

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        setCount((prev) => {
          if (prev >= text.length) {
            clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, speedMs);
    }, startDelayMs);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speedMs, startDelayMs]);

  const done = count >= text.length;

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">
        {text.slice(0, count)}
        {!done && (
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.65, repeat: Infinity }}
            className="ml-0.5 inline-block h-[0.88em] w-[0.07em] translate-y-[0.08em] bg-current align-baseline"
          />
        )}
        {!done && <span className="opacity-0 select-none">{text.slice(count)}</span>}
      </span>
    </span>
  );
}
