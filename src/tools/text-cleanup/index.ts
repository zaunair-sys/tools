import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.text-cleanup.title'),
  path: '/text-cleanup',
  description: translate('tools.text-cleanup.description'),
  keywords: ['remove-extra-spaces', 'remove-whitespace', 'remove-punctuation', 'remove-diacritics', 'censor-words', 'anonymize', 'remove-letters'],
  component: () => import('./text-cleanup.vue'),
  icon: AbcRound,
});
