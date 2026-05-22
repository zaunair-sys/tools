import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.text-lines.title'),
  path: '/text-lines',
  description: translate('tools.text-lines.description'),
  keywords: ['add-prefix-lines', 'add-suffix-lines', 'remove-prefix-lines', 'remove-suffix-lines', 'remove-empty-lines', 'remove-duplicate-lines', 'filter-lines', 'sort-lines', 'reverse-lines', 'randomize-lines', 'add-line-numbers', 'remove-line-numbers', 'count-lines', 'unwrap-lines'],
  component: () => import('./text-lines.vue'),
  icon: AbcRound,
});
