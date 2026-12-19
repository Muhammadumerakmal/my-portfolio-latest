// Live-swappable accent colors. Each accent carries a dark- and light-theme
// value (space-separated RGB channels) so colored accents stay readable when
// the theme flips. "lime" is the default and comes straight from index.css;
// "mono" (white/black) stays available in the picker.
export const ACCENTS = [
  { name: 'Lime', key: 'lime', dark: '163 255 18', light: '77 124 15' },
  { name: 'Cyan', key: 'cyan', dark: '34 211 238', light: '14 116 144' },
  { name: 'Violet', key: 'violet', dark: '167 139 250', light: '109 40 217' },
  { name: 'Amber', key: 'amber', dark: '251 191 36', light: '180 83 9' },
  { name: 'Rose', key: 'rose', dark: '251 113 133', light: '190 18 60' },
  { name: 'Sky', key: 'sky', dark: '56 189 248', light: '3 105 161' },
  { name: 'Mono', key: 'mono', dark: '255 255 255', light: '12 12 12' },
];

export const DEFAULT_ACCENT = 'lime';

const isLightTheme = () =>
  typeof document !== 'undefined' && document.documentElement.classList.contains('light');

// Resolve an accent entry (or key/name) to the RGB string for the active theme.
export const resolveAccent = (accent) => {
  const entry =
    typeof accent === 'string'
      ? ACCENTS.find(
          (a) =>
            a.key === accent.toLowerCase() || a.name.toLowerCase() === accent.toLowerCase()
        ) || ACCENTS[0]
      : accent || ACCENTS[0];
  return isLightTheme() ? entry.light : entry.dark;
};

// Resolve any stored/legacy value to an accent entry.
const normalize = (value) => {
  if (!value) return ACCENTS[0];
  const byKey = ACCENTS.find(
    (a) => a.key === String(value).toLowerCase() || a.dark === value || a.name.toLowerCase() === String(value).toLowerCase()
  );
  return byKey || ACCENTS[0];
};

// Apply an accent by overriding the CSS variable on <html>. For the default
// lime accent we *remove* the inline override so the theme's own light/dark
// values take over again.
export const applyAccent = (value, { persist = true } = {}) => {
  const entry = normalize(value);
  const root = document.documentElement;
  if (entry.key === DEFAULT_ACCENT) {
    root.style.removeProperty('--color-primary');
  } else {
    root.style.setProperty('--color-primary', resolveAccent(entry));
  }
  if (persist) {
    try {
      localStorage.setItem('accent', entry.key);
    } catch {
      /* storage unavailable — ignore */
    }
  }
  // Let any mounted picker re-sync when the accent is changed elsewhere
  // (e.g. from the command palette or terminal).
  window.dispatchEvent(new CustomEvent('accentchange', { detail: entry.key }));
  return entry;
};

export const getSavedAccent = () => {
  try {
    return normalize(localStorage.getItem('accent')).key;
  } catch {
    return DEFAULT_ACCENT;
  }
};

// Re-resolve the saved accent whenever the theme changes (light/dark values
// differ), and once on boot so a stored accent matches the active theme.
export const initAccent = () => {
  const saved = getSavedAccent();
  if (saved !== DEFAULT_ACCENT) applyAccent(saved, { persist: false });
  const sync = () => {
    const current = getSavedAccent();
    if (current !== DEFAULT_ACCENT) applyAccent(current, { persist: false });
  };
  window.addEventListener('themechange', sync);
  return () => window.removeEventListener('themechange', sync);
};
