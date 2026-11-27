import { defineThemes } from '../theme/theme.models';
import { appThemes } from '../theme/themes';

const sizes = {
  small: {
    height: '30px',
    fontSize: '12px',
  },
  medium: {
    height: '38px',
    fontSize: '14px',
  },
  large: {
    height: '44px',
    fontSize: '15px',
  },
};

export const { useTheme } = defineThemes({
  dark: {
    sizes,

    backgroundColor: '#0f172a',
    borderColor: '#243044',
    dropdownShadow: '0 24px 50px -20px rgba(0, 0, 0, 0.75)',

    option: {
      hover: {
        backgroundColor: '#1e293b',
      },
      active: {
        textColor: appThemes.dark.primary.color,
      },
    },

    focus: {
      backgroundColor: '#111827',
    },
  },
  light: {
    sizes,

    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    dropdownShadow: '0 24px 50px -24px rgba(15, 23, 42, 0.32)',

    option: {
      hover: {
        backgroundColor: '#f1f5f9',
      },
      active: {
        textColor: appThemes.light.primary.color,
      },
    },

    focus: {
      backgroundColor: '#ffffff',
    },
  },
});
