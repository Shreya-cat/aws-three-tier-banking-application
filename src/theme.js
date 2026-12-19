export const THEME_STORAGE_KEY = 'nexabank_theme_prefs_v1';

export const THEME_PRESETS = {
  midnight: {
    id: 'midnight',
    name: 'Midnight Blue',
    description: 'Deep navy surfaces with electric blue highlights',
    swatches: ['#0B132B', '#2563EB', '#FFFFFF', '#CBD5E1'],
    light: {
      bg: '#F4F6FA',
      surface: '#FFFFFF',
      surfaceAlt: '#E2E8F0',
      text: '#0B132B',
      muted: '#475569',
      border: '#CBD5E1',
      accent: '#2563EB',
      accentHover: '#1D4ED8',
      accentText: '#FFFFFF',
    },
    dark: {
      bg: '#0B132B',
      surface: '#111C3A',
      surfaceAlt: '#1C2B52',
      text: '#F8FAFC',
      muted: '#94A3B8',
      border: '#263866',
      accent: '#3B82F6',
      accentHover: '#2563EB',
      accentText: '#FFFFFF',
    },
  },
  purple: {
    id: 'purple',
    name: 'Elegant Purple',
    description: 'Deep purple framing with lavender accents',
    swatches: ['#2E1065', '#A78BFA', '#FFFFFF', '#EDE9FE'],
    light: {
      bg: '#FAF8FF',
      surface: '#FFFFFF',
      surfaceAlt: '#EDE9FE',
      text: '#2E1065',
      muted: '#5B4B7A',
      border: '#DDD6FE',
      accent: '#7C3AED',
      accentHover: '#6D28D9',
      accentText: '#FFFFFF',
    },
    dark: {
      bg: '#16092E',
      surface: '#241047',
      surfaceAlt: '#341963',
      text: '#F5F3FF',
      muted: '#C4B5FD',
      border: '#4C2B87',
      accent: '#A78BFA',
      accentHover: '#8B5CF6',
      accentText: '#16092E',
    },
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald Finance',
    description: 'Deep green authority paired with crisp mint',
    swatches: ['#064E3B', '#34D399', '#FFFFFF', '#D1FAE5'],
    light: {
      bg: '#F3FAF7',
      surface: '#FFFFFF',
      surfaceAlt: '#D1FAE5',
      text: '#064E3B',
      muted: '#3F6257',
      border: '#A7F3D0',
      accent: '#059669',
      accentHover: '#047857',
      accentText: '#FFFFFF',
    },
    dark: {
      bg: '#06211A',
      surface: '#0B3328',
      surfaceAlt: '#124738',
      text: '#ECFDF5',
      muted: '#86EFAC',
      border: '#1B5E4B',
      accent: '#34D399',
      accentHover: '#10B981',
      accentText: '#06211A',
    },
  },
  warm: {
    id: 'warm',
    name: 'Warm Minimal',
    description: 'Editorial beige and cream with charcoal contrast',
    swatches: ['#E7DFD3', '#F7F3EC', '#27272A', '#D6CEC2'],
    light: {
      bg: '#F7F3EC',
      surface: '#FFFDF9',
      surfaceAlt: '#E7DFD3',
      text: '#27272A',
      muted: '#57534E',
      border: '#D6CEC2',
      accent: '#3F3F46',
      accentHover: '#18181B',
      accentText: '#FFFFFF',
    },
    dark: {
      bg: '#181614',
      surface: '#23201D',
      surfaceAlt: '#312C28',
      text: '#F5F2ED',
      muted: '#A8A29E',
      border: '#3F3934',
      accent: '#D6CEC2',
      accentHover: '#E7DFD3',
      accentText: '#181614',
    },
  },
  rosegold: {
    id: 'rosegold',
    name: 'Rose Gold',
    description: 'Muted rose and soft pink on warm neutrals',
    swatches: ['#9D5C63', '#F3D5D8', '#FAF6F5', '#E6D8D5'],
    light: {
      bg: '#FAF6F5',
      surface: '#FFFFFF',
      surfaceAlt: '#F3D5D8',
      text: '#3A2529',
      muted: '#6E5156',
      border: '#E6D8D5',
      accent: '#9D5C63',
      accentHover: '#824950',
      accentText: '#FFFFFF',
    },
    dark: {
      bg: '#1F1416',
      surface: '#2D1D20',
      surfaceAlt: '#3E282C',
      text: '#FDF6F6',
      muted: '#D8B4B8',
      border: '#52363B',
      accent: '#E0A4AA',
      accentHover: '#CF8B92',
      accentText: '#1F1416',
    },
  },
};

export const DEFAULT_THEME_PREFS = {
  presetId: 'midnight',
  mode: 'system',
  customAccent: '',
};

export function getSystemMode() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

export function loadThemePrefs() {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (!raw) return DEFAULT_THEME_PREFS;
    const parsed = JSON.parse(raw);
    return {
      presetId: THEME_PRESETS[parsed.presetId] ? parsed.presetId : DEFAULT_THEME_PREFS.presetId,
      mode: ['light', 'dark', 'system'].includes(parsed.mode) ? parsed.mode : DEFAULT_THEME_PREFS.mode,
      customAccent: typeof parsed.customAccent === 'string' ? parsed.customAccent : '',
    };
  } catch {
    return DEFAULT_THEME_PREFS;
  }
}

export function saveThemePrefs(prefs) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function resolveThemeTokens(prefs) {
  const preset = THEME_PRESETS[prefs.presetId] || THEME_PRESETS.midnight;
  const effectiveMode = prefs.mode === 'system' ? getSystemMode() : prefs.mode;
  const base = preset[effectiveMode] || preset.light;
  const hasCustomAccent = /^#[0-9A-Fa-f]{6}$/.test(prefs.customAccent);

  return {
    presetId: preset.id,
    presetName: preset.name,
    mode: prefs.mode,
    effectiveMode,
    mobile: '768px',
    bg: base.bg,
    surface: base.surface,
    surfaceAlt: base.surfaceAlt,
    text: base.text,
    muted: base.muted,
    border: base.border,
    accent: hasCustomAccent ? prefs.customAccent : base.accent,
    accentHover: hasCustomAccent ? prefs.customAccent : base.accentHover,
    accentText: base.accentText,
  };
}

export const theme = resolveThemeTokens(DEFAULT_THEME_PREFS);
