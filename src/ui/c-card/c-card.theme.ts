import { defineThemes } from '../theme/theme.models';
import { appThemes } from '../theme/themes';

export const { useTheme } = defineThemes({
  dark: {
    backgroundColor: appThemes.dark.surface,
    borderColor: appThemes.dark.primary.colorFaded,
    titleColor: appThemes.dark.text.baseColor,
  },
  light: {
    backgroundColor: appThemes.light.surface,
    borderColor: appThemes.light.primary.colorFaded,
    titleColor: appThemes.light.text.baseColor,
  },
});
