import {
  defineConfig,
  presetAttributify,
  presetTypography,
  presetUno,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss';

import { presetScrollbar } from 'unocss-preset-scrollbar';

export default defineConfig({
  presets: [presetUno(), presetAttributify({ ignoreAttributes: ['size'] }), presetTypography(), presetScrollbar()],
  transformers: [transformerDirectives(), transformerVariantGroup()],
  theme: {
    colors: {
      primary: {
        DEFAULT: '#4f46e5',
        50: '#eef2ff',
        100: '#e0e7ff',
        200: '#c7d2fe',
        300: '#a5b4fc',
        400: '#818cf8',
        500: '#6366f1',
        600: '#4f46e5',
        700: '#4338ca',
        800: '#3730a3',
        900: '#312e81',
      },
      accent: '#06b6d4',
      ink: '#0f172a',
      muted: '#64748b',
      line: '#e2e8f0',
    },
    fontFamily: {
      sans: 'Inter, "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      mono: '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace',
    },
    boxShadow: {
      soft: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.16)',
      lift: '0 18px 40px -18px rgba(15, 23, 42, 0.28), 0 4px 12px -6px rgba(15, 23, 42, 0.12)',
    },
    borderRadius: {
      'card': '14px',
      'xl': '12px',
      '2xl': '16px',
      '3xl': '22px',
    },
  },
  shortcuts: {
    'pretty-scrollbar': 'scrollbar scrollbar-rounded scrollbar-thumb-color-gray-300 scrollbar-track-color-transparent dark:scrollbar-thumb-color-slate-600 dark:scrollbar-track-color-transparent',
    'divider': 'h-1px bg-current op-10',
    'bg-surface': 'bg-[var(--app-surface)]',
    'bg-background': 'bg-[var(--app-bg)]',
    'text-muted': 'text-[var(--app-text-muted)]',
    'surface-card': 'bg-surface border border-line rounded-card shadow-soft',
    'icon-button': 'inline-flex items-center justify-center w-9 h-9 rounded-xl text-muted transition-all duration-200 hover:(bg-primary-50 text-primary-600) dark:hover:(bg-white/8 text-primary-300)',
    'section-label': 'text-xs font-600 uppercase tracking-0.14em text-muted',
  },
});
