import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.shift-letters.title'),
  path: '/shift-letters',
  description: translate('tools.shift-letters.description'),
  keywords: ['increment-letters', 'decrement-letters'],
  component: () => import('./shift-letters.vue'),
  icon: AbcRound,
});
