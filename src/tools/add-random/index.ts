import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.add-random.title'),
  path: '/add-random',
  description: translate('tools.add-random.description'),
  keywords: ['add-random-words', 'add-random-letters', 'introduce-errors'],
  component: () => import('./add-random.vue'),
  icon: AbcRound,
});
