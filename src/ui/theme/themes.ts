import { defineThemes } from './theme.models';

export const { themes: appThemes, useTheme: useAppTheme } = defineThemes({
  light: {
    background: '#f8fafc',
    surface: '#ffffff',
    text: {
      baseColor: '#0f172a',
      mutedColor: '#64748b',
    },
    default: {
      color: 'rgba(15, 23, 42, 0.05)',
      colorHover: 'rgba(15, 23, 42, 0.09)',
      colorPressed: 'rgba(15, 23, 42, 0.14)',
    },
    primary: {
      color: '#4f46e5',
      colorHover: '#6366f1',
      colorPressed: '#4338ca',
      colorFaded: '#eef2ff',
    },
    warning: {
      color: '#d97706',
      colorHover: '#f59e0b',
      colorPressed: '#b45309',
      colorFaded: '#fffbeb',
    },
    success: {
      color: '#059669',
      colorHover: '#10b981',
      colorPressed: '#047857',
      colorFaded: '#ecfdf5',
    },
    error: {
      color: '#e11d48',
      colorHover: '#f43f5e',
      colorPressed: '#be123c',
      colorFaded: '#fff1f2',
    },
  },
  dark: {
    background: '#0b1120',
    surface: '#111827',
    text: {
      baseColor: '#e2e8f0',
      mutedColor: '#94a3b8',
    },
    default: {
      color: 'rgba(148, 163, 184, 0.1)',
      colorHover: 'rgba(148, 163, 184, 0.16)',
      colorPressed: 'rgba(148, 163, 184, 0.24)',
    },
    primary: {
      color: '#818cf8',
      colorHover: '#a5b4fc',
      colorPressed: '#6366f1',
      colorFaded: '#312e814d',
    },
    warning: {
      color: '#fbbf24',
      colorHover: '#fcd34d',
      colorPressed: '#f59e0b',
      colorFaded: '#78350f4d',
    },
    success: {
      color: '#34d399',
      colorHover: '#6ee7b7',
      colorPressed: '#10b981',
      colorFaded: '#064e3b4d',
    },
    error: {
      color: '#fb7185',
      colorHover: '#fda4af',
      colorPressed: '#f43f5e',
      colorFaded: '#8813374d',
    },
  },
});
