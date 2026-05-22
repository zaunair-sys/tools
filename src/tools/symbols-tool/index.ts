import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.symbols-tool.title'),
  path: '/symbols-tool',
  description: translate('tools.symbols-tool.description'),
  keywords: ['insert-symbols', 'add-symbols-around', 'add-symbols-around-words', 'remove-symbols-around-words', 'remove-random-symbols', 'sort-symbols'],
  component: () => import('./symbols-tool.vue'),
  icon: AbcRound,
});
