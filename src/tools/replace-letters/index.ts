import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.replace-letters.title'),
  path: '/replace-letters',
  description: translate('tools.replace-letters.description'),
  keywords: ['replace-letters-in-text', 'replace-vowels', 'replace-consonants'],
  component: () => import('./replace-letters.vue'),
  icon: AbcRound,
});
