import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.text-analysis.title'),
  path: '/text-analysis',
  description: translate('tools.text-analysis.description'),
  keywords: ['length', 'letter-sum', 'word-count', 'entropy', 'complexity', 'top-letters', 'top-words', 'unique-words', 'duplicate-words', 'unique-letters', 'duplicate-letters', 'remove-duplicate-words'],
  component: () => import('./text-analysis.vue'),
  icon: AbcRound,
});
