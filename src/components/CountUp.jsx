import { useRef, useEffect } from 'react';
import { useInView, animate, useReducedMotion } from 'framer-motion';

// Counts up from 0 to the number in `value` once scrolled into view,
// preserving any suffix like "+" or "%". Non-numeric values render as-is,
// and reduced-motion users see the final value immediately.
const CountUp = ({ value, duration = 1.2 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduceMotion = useReducedMotion();
  const parts = String(value).match(/^(\d+)(.*)$/);
  const target = parts ? parseInt(parts[1], 10) : null;
  const suffix = parts ? parts[2] : '';
  const isNumeric = target !== null;

  useEffect(() => {
    if (!inView || !isNumeric || reduceMotion || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, target, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => {
        node.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, isNumeric, reduceMotion, target, suffix, duration]);

  if (!isNumeric) return <span ref={ref}>{value}</span>;
  return <span ref={ref}>{reduceMotion ? value : `0${suffix}`}</span>;
};

export default CountUp;
