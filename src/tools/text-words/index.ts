import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.text-words.title'),
  path: '/text-words',
  description: translate('tools.text-words.description'),
  keywords: ['wrap-words', 'reverse-words', 'swap-letters', 'swap-words', 'duplicate-words', 'remove-words', 'replace-words', 'prefix-words', 'suffix-words', 'remove-prefix-words', 'remove-suffix-words', 'sort-words', 'randomize-words', 'scramble-words', 'sort-letters-in-words', 'randomize-letters-in-words', 'remove-random-letters', 'duplicate-letters-in-words', 'erase-letters-from-words', 'erase-words-from-text'],
  component: () => import('./text-words.vue'),
  icon: AbcRound,
});
