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

// Decorative "agent in production" snippet — the product visual for the hero
// card. Purely illustrative, so it is hidden from assistive tech.
const CodePreview = ({ reduceMotion }) => {
  const lines = [
    <>
      <span className="text-primary">const</span> agent = <span className="text-primary">new</span> Agent(tools);
    </>,
    <>
      <span className="text-primary">await</span> agent.run(task);
    </>,
    <span className="text-muted/60">{'// → shipped to production'}</span>,
  ];

  return (
    <div
      aria-hidden="true"
      className="rounded-xl border border-foreground/10 bg-background/70 p-3 mb-4 font-mono text-[11px] leading-relaxed text-muted overflow-hidden"
    >
      <div className="flex items-center gap-1.5 mb-2">
        <span className="w-2 h-2 rounded-full bg-foreground/20" />
        <span className="w-2 h-2 rounded-full bg-foreground/20" />
        <span className="w-2 h-2 rounded-full bg-primary/70" />
        <span className="ml-2 text-[10px] text-muted/80">agent.ts</span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[10px] text-primary">
          <span className={`w-1.5 h-1.5 rounded-full bg-primary ${reduceMotion ? '' : 'motion-safe:animate-pulse'}`} />
          live
        </span>
      </div>
      <div className="space-y-0.5 whitespace-pre">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={reduceMotion ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + i * 0.18, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {line}
            {i === lines.length - 1 && !reduceMotion && (
              <span className="ml-1 inline-block h-[11px] w-[6px] translate-y-[1px] bg-primary/80 motion-safe:animate-pulse" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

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
      className="relative z-10 bg-card/90 backdrop-blur-xl rounded-2xl border border-foreground/15 glow-border p-4 sm:p-5 text-left overflow-hidden w-full"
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
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] whitespace-nowrap">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          {hero.badge}
        </span>
        <span
          className="inline-flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs text-muted whitespace-nowrap shrink-0"
          title={personalInfo.location}
        >
          <Clock size={12} className="text-primary" aria-hidden="true" />
          <span className="tabular-nums">{time}</span>
          <span className="text-muted/70 hidden sm:inline">{hero.timezoneLabel}</span>
        </span>
      </div>

      {/* Identity */}
      <div className="flex items-center gap-3 mb-4">
        <div
          aria-hidden="true"
          className="grid place-items-center w-11 h-11 shrink-0 rounded-xl border border-foreground/10 bg-gradient-to-br from-primary/25 via-card to-surface headline-display text-lg leading-none"
        >
          UM
        </div>
        <div className="min-w-0">
          <p className="font-display font-extrabold tracking-tight text-sm uppercase leading-tight">
            {personalInfo.name}
          </p>
          <p className="text-[11px] text-muted leading-snug mt-0.5">
            {personalInfo.title}
          </p>
        </div>
      </div>

      <CodePreview reduceMotion={reduceMotion} />

      {/* Currently building */}
      {hero.currentlyBuilding && (
        <div className="flex items-start gap-2 mb-4 text-xs sm:text-[13px]">
          <Hammer size={14} className="text-primary mt-0.5 shrink-0" aria-hidden="true" />
          <p className="text-muted leading-relaxed">
            <span className="text-foreground/90 font-medium">Currently building</span>{' '}
            {hero.currentlyBuilding}.
          </p>
        </div>
      )}

      {/* Stats + CTA */}
      <div className="flex items-end justify-between gap-3 pt-3.5 border-t border-foreground/10">
        <div className="flex items-center gap-5">
          <div>
            <div className="text-lg font-bold text-primary tabular-nums leading-tight">
              <CountUp value={`${shipped}+`} />
            </div>
            <div className="text-[11px] text-muted">Projects shipped</div>
          </div>
          <div>
            <div className="text-lg font-bold text-primary tabular-nums leading-tight">
              <CountUp value={live} />
            </div>
            <div className="text-[11px] text-muted">Live demos</div>
          </div>
        </div>
        <a
          href="#contact"
          className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary text-primary-fg pl-4 pr-3.5 py-2 text-xs font-semibold transition-all duration-300 hover:gap-2.5 hover:bg-primary/90"
        >
          Let&apos;s talk
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </motion.div>
  );
};

export default StatusCard;
