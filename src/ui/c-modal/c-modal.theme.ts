import { defineThemes } from '../theme/theme.models';
import { appThemes } from '../theme/themes';

export const { useTheme } = defineThemes({
  dark: {
    background: appThemes.dark.surface,
  },
  light: {
    background: appThemes.light.surface,
  },
});
