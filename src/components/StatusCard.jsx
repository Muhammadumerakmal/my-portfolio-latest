import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Hammer } from 'lucide-react';
import { personalInfo, hero, projects } from '../data/portfolioData';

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
// centerpiece. Purely illustrative, so it is hidden from assistive tech.
const CodePreview = () => (
  <div
    aria-hidden="true"
    className="rounded-xl border border-foreground/10 bg-background/70 p-3 mb-4 font-mono text-[11px] leading-relaxed text-muted overflow-hidden"
  >
    <div className="flex items-center gap-1.5 mb-2">
      <span className="w-2 h-2 rounded-full bg-foreground/20" />
      <span className="w-2 h-2 rounded-full bg-foreground/20" />
      <span className="w-2 h-2 rounded-full bg-primary/70" />
      <span className="ml-2 text-[10px] text-muted/80">agent.ts</span>
    </div>
    <div className="space-y-0.5 whitespace-pre">
      <div>
        <span className="text-primary">const</span> agent = <span className="text-primary">new</span> Agent(tools);
      </div>
      <div>
        <span className="text-primary">await</span> agent.run(task);
      </div>
      <div className="text-muted/60">{'// → shipped to production'}</div>
    </div>
  </div>
);

const StatusCard = () => {
  const [time, setTime] = useState(localTime);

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
      transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 bg-card/90 backdrop-blur-xl rounded-2xl border border-foreground/15 glow-border p-4 sm:p-5 text-left overflow-hidden w-full"
    >
      {/* Top sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      />

      {/* Availability + local time */}
      <div className="flex items-center justify-between gap-2 mb-4">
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
      <p className="font-display font-extrabold tracking-tight text-sm uppercase leading-tight mb-3">
        {personalInfo.name}
      </p>

      <CodePreview />

      {/* Currently building */}
      {hero.currentlyBuilding && (
        <div className="flex items-start gap-2 mb-4 text-xs sm:text-sm">
          <Hammer size={14} className="text-primary mt-0.5 shrink-0" aria-hidden="true" />
          <p className="text-muted leading-relaxed">
            <span className="text-foreground/90 font-medium">Currently building</span>{' '}
            {hero.currentlyBuilding}.
          </p>
        </div>
      )}

      {/* Mini stat row */}
      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-foreground/10">
        <div>
          <div className="text-xl font-bold text-primary tabular-nums leading-tight">{shipped}+</div>
          <div className="text-[11px] text-muted">Projects shipped</div>
        </div>
        <div>
          <div className="text-xl font-bold text-primary tabular-nums leading-tight">{live}</div>
          <div className="text-[11px] text-muted">Live demos</div>
        </div>
      </div>
    </motion.div>
  );
};

export default StatusCard;
