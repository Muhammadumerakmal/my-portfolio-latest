import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Hammer, ArrowUpRight } from 'lucide-react';
import { personalInfo, hero, projects } from '../data/portfolioData';
import CountUp from './CountUp';

// Formats the current time in the configured timezone (e.g. Karachi), so the
// card shows real local time for the visitor to gauge overlap.
const localTime = () => {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: hero.timezone || 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '';
  }
};

// Compact hero status card — a small thumbnail + identity + CTA cluster that
// mirrors the reference's top-right product card.
const StatusCard = () => {
  const [time, setTime] = useState(localTime);
  const reduceMotion = useReducedMotion();

  // Tick once a minute — enough for a clock, cheap on the main thread.
  useEffect(() => {
    const id = setInterval(() => setTime(localTime()), 30_000);
    return () => clearInterval(id);
  }, []);

  const shipped = projects.length;
  const live = projects.filter((p) => p.demo).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 w-full bg-card/85 backdrop-blur-xl rounded-2xl border border-foreground/15 glow-border p-4 text-left overflow-hidden"
    >
      {/* Animated top sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
      >
        <motion.div
          className="h-full w-1/2 bg-gradient-to-r from-transparent via-primary/80 to-transparent"
          animate={reduceMotion ? undefined : { x: ['-150%', '250%'] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }}
        />
      </div>

      {/* Availability + local time */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          {hero.badge}
        </span>
        <span
          className="inline-flex items-center gap-1.5 text-[11px] text-muted whitespace-nowrap shrink-0"
          title={personalInfo.location}
        >
          <Clock size={12} className="text-primary" aria-hidden="true" />
          <span className="tabular-nums">{time}</span>
          <span className="text-muted/70 hidden sm:inline">{hero.timezoneLabel}</span>
        </span>
      </div>

      {/* Identity + CTA */}
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="grid place-items-center w-12 h-12 shrink-0 rounded-xl border border-foreground/10 bg-gradient-to-br from-primary/25 via-card to-surface headline-display text-lg leading-none"
        >
          UA
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-display font-extrabold tracking-tight text-[13px] uppercase leading-tight truncate">
            {personalInfo.name}
          </p>
          <p className="text-[11px] text-muted leading-snug mt-0.5 truncate">
            {personalInfo.title}
          </p>
        </div>
        <a
          href="#contact"
          aria-label="Let's talk"
          className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary text-primary-fg px-2.5 sm:pl-3.5 sm:pr-3 py-2 text-[11px] font-semibold transition-all duration-300 hover:gap-2 hover:bg-primary/90"
        >
          <span className="hidden sm:inline">Let&apos;s talk</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>

      {/* Compact footer: stats + what I'm building */}
      <div className="mt-3 pt-2.5 border-t border-foreground/10 flex items-center justify-between gap-3 text-[11px] text-muted">
        <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
          <span className="font-semibold text-primary tabular-nums">
            <CountUp value={`${shipped}+`} />
          </span>
          shipped
          <span className="text-muted/40 mx-0.5" aria-hidden="true">·</span>
          <span className="font-semibold text-primary tabular-nums">
            <CountUp value={live} />
          </span>
          live
        </span>
        {hero.currentlyBuilding && (
          <span
            className="inline-flex items-center gap-1.5 min-w-0"
            title={`Currently building ${hero.currentlyBuilding}`}
          >
            <Hammer size={12} className="text-primary shrink-0" aria-hidden="true" />
            <span className="truncate">Building: {hero.currentlyBuilding}</span>
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default StatusCard;
