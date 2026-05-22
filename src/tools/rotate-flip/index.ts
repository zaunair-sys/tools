import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.rotate-flip.title'),
  path: '/rotate-flip',
  description: translate('tools.rotate-flip.description'),
  keywords: ['rotate', 'flip'],
  component: () => import('./rotate-flip.vue'),
  icon: AbcRound,
});
