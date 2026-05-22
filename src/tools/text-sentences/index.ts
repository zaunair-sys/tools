import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.text-sentences.title'),
  path: '/text-sentences',
  description: translate('tools.text-sentences.description'),
  keywords: ['reverse-sentences', 'duplicate-sentences', 'remove-sentences', 'sort-sentences', 'randomize-sentences', 'filter-sentences'],
  component: () => import('./text-sentences.vue'),
  icon: AbcRound,
});
