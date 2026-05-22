import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.letters-digits.title'),
  path: '/letters-digits',
  description: translate('tools.letters-digits.description'),
  keywords: ['letters-to-digits', 'digits-to-letters', 'replace-words-digits', 'replace-digits-words'],
  component: () => import('./letters-digits.vue'),
  icon: AbcRound,
});
