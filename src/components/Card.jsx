import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const Card = ({ children, className = '', hover = true, glow = false, tilt = false }) => {
  const reduceMotion = useReducedMotion();
  const baseStyles = `bg-card/90 rounded-2xl border border-foreground/10 overflow-hidden transition-colors duration-300 ${
    hover ? 'hover:border-primary/30' : ''
  }`;
  const glowStyles = glow ? 'glow-soft' : '';

  // Cursor position within the card (0..1 on each axis).
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  // Map cursor position to a gentle 3D tilt, smoothed with a spring.
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-6, 6]), {
    stiffness: 200,
    damping: 20,
  });

  const glareX = useTransform(mouseX, (v) => `${v * 100}%`);
  const glareY = useTransform(mouseY, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(300px circle at ${glareX} ${glareY}, rgb(var(--color-primary) / 0.10), transparent 70%)`;

  const handleMouseMove = (e) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const resetTilt = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const revealProps = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.45, ease: EASE },
  };

  const tiltEnabled = tilt && !reduceMotion;

  if (!tiltEnabled) {
    return (
      <motion.div
        className={`${baseStyles} ${glowStyles} ${className}`}
        {...revealProps}
        whileHover={hover && !reduceMotion ? { y: -4, transition: { duration: 0.2 } } : {}}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className={`${baseStyles} ${glowStyles} ${className} relative will-change-transform`}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      {...revealProps}
      whileHover={hover ? { y: -4 } : {}}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{ background: spotlight }}
      />
      {children}
    </motion.div>
  );
};

export default Card;
