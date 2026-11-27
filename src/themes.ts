import type { GlobalThemeOverrides } from 'naive-ui';

const fontFamily = 'Inter, "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

export const lightThemeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#4f46e5',
    primaryColorHover: '#6366f1',
    primaryColorPressed: '#4338ca',
    primaryColorSuppl: '#6366f1',
    infoColor: '#0284c7',
    successColor: '#059669',
    warningColor: '#d97706',
    errorColor: '#e11d48',
    bodyColor: '#f8fafc',
    cardColor: '#ffffff',
    modalColor: '#ffffff',
    popoverColor: '#ffffff',
    inputColor: '#ffffff',
    tableColor: '#ffffff',
    baseColor: '#ffffff',
    textColorBase: '#0f172a',
    textColor1: '#0f172a',
    textColor2: '#334155',
    textColor3: '#64748b',
    placeholderColor: '#94a3b8',
    borderColor: '#e2e8f0',
    dividerColor: '#e2e8f0',
    hoverColor: '#f1f5f9',
    scrollbarColor: '#cbd5e1',
    borderRadius: '10px',
    borderRadiusSmall: '7px',
    fontFamily,
  },

  Checkbox: {
    borderRadius: '7px',
    border: '1px solid #cbd5e1',
    borderHover: '1px solid #6366f1',
    borderChecked: '1px solid #4f46e5',
    borderFocus: '1px solid #4f46e5',
    colorChecked: '#4f46e5',
    colorCheckedHover: '#6366f1',
    colorCheckedPressed: '#4338ca',
    checkColor: '#ffffff',
    labelTextColor: '#334155',
    labelTextColorChecked: '#0f172a',
    boxShadowFocus: '0 0 0 3px rgba(79, 70, 229, 0.16)',
  },

  Layout: {
    color: '#f8fafc',
    siderColor: '#ffffff',
    siderBorderColor: '#e2e8f0',
  },

  Card: {
    color: '#ffffff',
    borderColor: '#e2e8f0',
    borderRadius: '14px',
  },

  Button: {
    borderRadiusMedium: '10px',
    borderRadiusSmall: '8px',
    borderRadiusRound: '999px',
    fontSizeMedium: '14px',
    fontWeight: '500',
  },

  Input: {
    borderRadius: '10px',
    border: '1px solid #e2e8f0',
    borderHover: '1px solid #a5b4fc',
    borderFocus: '1px solid #4f46e5',
    colorFocus: '#ffffff',
  },

  Menu: {
    itemHeight: '36px',
    itemBorderRadius: '8px',
    itemColorHover: '#f1f5f9',
    itemColorActive: '#eef2ff',
    itemColorActiveHover: '#e0e7ff',
    itemTextColor: '#475569',
    itemTextColorHover: '#0f172a',
    itemTextColorActive: '#4338ca',
    itemTextColorActiveHover: '#4338ca',
    itemIconColor: '#94a3b8',
    itemIconColorHover: '#4f46e5',
    itemIconColorActive: '#4f46e5',
    itemIconColorActiveHover: '#4f46e5',
  },

  Modal: {
    borderRadius: '18px',
    color: '#ffffff',
  },

  Tooltip: {
    borderRadius: '8px',
    color: '#0f172a',
    textColor: '#ffffff',
  },

  AutoComplete: {
    peers: {
      InternalSelectMenu: { height: '500px', borderRadius: '12px' },
    },
  },
};

export const darkThemeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#818cf8',
    primaryColorHover: '#a5b4fc',
    primaryColorPressed: '#6366f1',
    primaryColorSuppl: '#818cf8',
    infoColor: '#38bdf8',
    successColor: '#34d399',
    warningColor: '#fbbf24',
    errorColor: '#fb7185',
    bodyColor: '#0b1120',
    cardColor: '#111827',
    modalColor: '#111827',
    popoverColor: '#1e293b',
    inputColor: '#0f172a',
    tableColor: '#111827',
    baseColor: '#111827',
    textColorBase: '#e2e8f0',
    textColor1: '#f1f5f9',
    textColor2: '#cbd5e1',
    textColor3: '#94a3b8',
    placeholderColor: '#64748b',
    borderColor: '#243044',
    dividerColor: '#243044',
    hoverColor: '#1e293b',
    scrollbarColor: '#334155',
    borderRadius: '10px',
    borderRadiusSmall: '7px',
    fontFamily,
  },

  Checkbox: {
    borderRadius: '7px',
    border: '1px solid #475569',
    borderHover: '1px solid #a5b4fc',
    borderChecked: '1px solid #818cf8',
    borderFocus: '1px solid #818cf8',
    colorChecked: '#818cf8',
    colorCheckedHover: '#a5b4fc',
    colorCheckedPressed: '#6366f1',
    checkColor: '#0b1120',
    labelTextColor: '#cbd5e1',
    labelTextColorChecked: '#f1f5f9',
    boxShadowFocus: '0 0 0 3px rgba(129, 140, 248, 0.2)',
  },

  Layout: {
    color: '#0b1120',
    siderColor: '#0f172a',
    siderBorderColor: '#1e293b',
  },

  Card: {
    color: '#111827',
    borderColor: '#243044',
    borderRadius: '14px',
  },

  Button: {
    borderRadiusMedium: '10px',
    borderRadiusSmall: '8px',
    borderRadiusRound: '999px',
    fontSizeMedium: '14px',
    fontWeight: '500',
  },

  Input: {
    borderRadius: '10px',
    border: '1px solid #243044',
    borderHover: '1px solid #6366f1',
    borderFocus: '1px solid #818cf8',
    colorFocus: '#0f172a',
  },

  Menu: {
    itemHeight: '36px',
    itemBorderRadius: '8px',
    itemColorHover: '#1e293b',
    itemColorActive: '#312e814d',
    itemColorActiveHover: '#3730a380',
    itemTextColor: '#94a3b8',
    itemTextColorHover: '#f1f5f9',
    itemTextColorActive: '#c7d2fe',
    itemTextColorActiveHover: '#c7d2fe',
    itemIconColor: '#64748b',
    itemIconColorHover: '#a5b4fc',
    itemIconColorActive: '#a5b4fc',
    itemIconColorActiveHover: '#a5b4fc',
  },

  Modal: {
    borderRadius: '18px',
    color: '#111827',
  },

  Tooltip: {
    borderRadius: '8px',
    color: '#1e293b',
    textColor: '#f1f5f9',
  },

  AutoComplete: {
    peers: {
      InternalSelectMenu: { height: '500px', color: '#1e293b', borderRadius: '12px' },
    },
  },
};
