import { useState, useEffect, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Server,
  Bot,
  Layers,
  Workflow,
} from 'lucide-react';
import { track } from '@vercel/analytics';
import Button from '../components/Button';
import StatusCard from '../components/StatusCard';
import { personalInfo, hero } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];
const CAP_ICONS = { Server, Bot, Layers, Workflow };
const SLIDE_INTERVAL = 6500;

// Types out and deletes each role in a loop.
const TypewriterRoles = ({ roles, className = '' }) => {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!roles.length || reduceMotion) return;
    const current = roles[index];
    const atEnd = !deleting && subIndex === current.length;
    const atStart = deleting && subIndex === 0;
    const delay = atEnd ? 1500 : deleting ? 45 : 90;

    const timeout = setTimeout(() => {
      if (atEnd) {
        setDeleting(true);
      } else if (atStart) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else {
        setSubIndex((s) => s + (deleting ? -1 : 1));
      }
    }, delay);
    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index, roles, reduceMotion]);

  if (reduceMotion) {
    return <span className={`text-primary ${className}`}>{roles[0]}</span>;
  }

  return (
    <span className={`text-primary ${className}`} aria-live="off" aria-label={roles[index]}>
      {roles[index].substring(0, subIndex)}
      <span className="animate-pulse" aria-hidden="true">|</span>
    </span>
  );
};

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const slides = hero.slides;
  const total = slides.length;
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance the carousel (skipped for reduced-motion users).
  useEffect(() => {
    if (reduceMotion || paused || total < 2) return;
    const id = setInterval(() => setSlide((s) => (s + 1) % total), SLIDE_INTERVAL);
    return () => clearInterval(id);
  }, [paused, reduceMotion, total]);

  const go = useCallback(
    (dir) => setSlide((s) => (s + dir + total) % total),
    [total]
  );
  const current = slides[slide];

  // Cursor-reactive spotlight.
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${mouseX}px ${mouseY}px, rgb(var(--color-primary) / 0.10), transparent 70%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden px-5 sm:px-8 lg:px-12 pt-24 lg:pt-28 pb-10"
    >
      {/* Cursor-reactive spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: spotlight }}
      />

      {/* Studio lighting + drifting orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-[min(1100px,130vw)] aspect-[16/9] rounded-full bg-[radial-gradient(ellipse_at_center,rgb(var(--color-primary)/0.12),transparent_62%)] blur-2xl" />
        <motion.div
          className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary/[0.05] blur-3xl"
          animate={reduceMotion ? undefined : { scale: [1, 1.25, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-primary/[0.04] blur-3xl"
          animate={reduceMotion ? undefined : { scale: [1.2, 1, 1.2], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-x-6 lg:gap-y-5">
        {/* ── Headline block ────────────────────────────────────────────── */}
        <div className="order-1 lg:col-span-7 lg:col-start-1 lg:row-start-1 min-w-0 pt-2">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="h-px w-8 bg-foreground/40" aria-hidden="true" />
            <TypewriterRoles
              roles={hero.roles}
              className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.3em]"
            />
          </motion.div>

          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.h1
                key={slide}
                className="headline-display text-[clamp(2.9rem,7.2vw,5.8rem)]"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.08 } },
                  exit: { opacity: 0, y: -18, transition: { duration: 0.25 } },
                }}
                initial="hidden"
                animate="show"
                exit="exit"
              >
                {current.lines.map((line, i) => (
                  <span key={i} className="block overflow-hidden pb-1">
                    <motion.span
                      className={`block ${i === current.lines.length - 1 ? 'text-primary' : ''}`}
                      variants={{
                        hidden: { y: '110%' },
                        show: { y: '0%', transition: { duration: 0.7, ease: EASE } },
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </motion.h1>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={`sub-${slide}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-muted"
            >
              {current.sub}
            </motion.p>
          </AnimatePresence>

          <motion.div
            className="mt-7 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6, ease: EASE }}
          >
            {hero.buttons.map((btn) => (
              <Button
                key={btn.label}
                href={btn.href}
                variant={btn.variant}
                className="!px-5 !py-2.5 text-xs sm:text-sm"
              >
                {btn.label}
                {btn.variant === 'primary' && <ArrowRight size={17} aria-hidden="true" />}
              </Button>
            ))}
            {personalInfo.resumeUrl && (
              <Button
                href={personalInfo.resumeUrl}
                variant="ghost"
                external
                onClick={() => track('resume_download')}
                className="!px-5 !py-2.5 text-xs sm:text-sm"
              >
                <FileText size={16} aria-hidden="true" />
                {personalInfo.resumeLabel}
              </Button>
            )}
          </motion.div>
        </div>

        {/* ── Giant background wordmark ─────────────────────────────────── */}
        <div className="order-2 lg:col-span-12 lg:row-start-2 relative">
          <div className="flex items-end justify-between px-1 mb-1 relative z-20 select-none pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.span
                key={`tag-l-${slide}`}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.5em] text-foreground/70"
              >
                {current.tagLeft}
              </motion.span>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.span
                key={`tag-r-${slide}`}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.5em] text-foreground/70"
              >
                {current.tagRight}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="overflow-hidden select-none pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={`word-${slide}`}
                initial={{ opacity: 0, y: '28%' }}
                animate={{ opacity: 1, y: '0%' }}
                exit={{ opacity: 0, y: '-22%' }}
                transition={{ duration: 0.55, ease: EASE }}
                className="giant-word text-center text-[clamp(5.25rem,21.5vw,18.5rem)] text-foreground/[0.88] whitespace-nowrap"
              >
                {current.word.toUpperCase()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── Status card — top-right on desktop, below the word on mobile ── */}
        <div className="order-3 lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-start lg:justify-self-end w-full lg:max-w-sm">
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="will-change-transform"
          >
            <StatusCard />
          </motion.div>
        </div>

        {/* ── Bottom row: capability bar + carousel controls ────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7, ease: EASE }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="order-4 lg:col-span-12 lg:row-start-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
        >
          {/* Segmented capability bar */}
          <div className="lg:col-span-9 w-full">
            <div className="glass rounded-2xl border border-foreground/10 overflow-hidden grid grid-cols-2 sm:grid-cols-4 gap-px bg-foreground/10">
              {hero.capabilities.map((cap) => {
                const Icon = CAP_ICONS[cap.icon] || Server;
                return (
                  <div
                    key={cap.title}
                    className="flex items-center gap-2 px-3 py-3 bg-card/85 backdrop-blur-sm min-w-0"
                  >
                    <Icon size={16} className="text-primary shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="text-[11px] sm:text-xs font-semibold leading-tight">
                        {cap.title}
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-muted leading-tight truncate">
                        {cap.detail}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Carousel controls */}
          <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-4 lg:pr-8 2xl:pr-0">
            <div className="flex flex-col gap-1.5 min-w-[4.5rem]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted tabular-nums">
                {String(slide + 1).padStart(2, '0')}{' '}
                <span className="text-muted/50">/ {String(total).padStart(2, '0')}</span>
              </span>
              <div className="h-px w-full bg-foreground/15 overflow-hidden">
                {!reduceMotion && !paused && (
                  <motion.div
                    key={`bar-${slide}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: SLIDE_INTERVAL / 1000, ease: 'linear' }}
                    className="h-full w-full origin-left bg-primary"
                  />
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous slide"
                whileTap={{ scale: 0.92 }}
                className="grid place-items-center w-11 h-11 rounded-full border border-foreground/20 text-foreground/80 hover:text-primary hover:border-primary/60 transition-colors"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </motion.button>
              <motion.button
                type="button"
                onClick={() => go(1)}
                aria-label="Next slide"
                whileTap={{ scale: 0.92 }}
                className="grid place-items-center w-11 h-11 rounded-full bg-primary text-primary-fg hover:bg-primary/90 transition-colors"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
