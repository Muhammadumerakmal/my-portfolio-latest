import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// Shared section header used across every section, so the "badge → title →
// subtitle" pattern lives in one place. Adds two subtle touches for visual
// variety without new dependencies:
//   • a faint oversized index numeral behind the heading ("01", "02"…)
//   • an animated gradient underline that draws in under the accent word
// `align` ("center" | "left") lets sections alternate rhythm.
const SectionHeading = ({
  badge,
  icon: Icon,
  title,
  titleAccent,
  subtitle,
  index,
  align = 'center',
  className = '',
}) => {
  const centered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: EASE }}
      className={`relative mb-14 sm:mb-16 ${centered ? 'text-center' : 'text-left'} ${className}`}
    >
      {index && (
        <span
          aria-hidden="true"
          className={`pointer-events-none select-none absolute -top-10 sm:-top-16 giant-word leading-none text-primary/[0.07] text-[6rem] sm:text-[10rem] ${
            centered ? 'left-1/2 -translate-x-1/2' : 'left-0'
          }`}
        >
          {index}
        </span>
      )}

      {badge && (
        <motion.div
          className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/[0.06] border border-primary/20 mb-6"
          whileHover={{ scale: 1.04 }}
        >
          {Icon && <Icon size={14} className="text-primary" aria-hidden="true" />}
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
            {badge}
          </span>
        </motion.div>
      )}

      <h2 className="relative headline-display text-3xl sm:text-5xl md:text-6xl mb-4">
        {title ? <>{title} </> : null}
        {titleAccent && (
          <span className="relative inline-block text-primary">
            {titleAccent}
            <motion.span
              aria-hidden="true"
              className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-primary to-primary/10"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
            />
          </span>
        )}
      </h2>

      {subtitle && (
        <p className={`text-base sm:text-lg text-muted ${centered ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
