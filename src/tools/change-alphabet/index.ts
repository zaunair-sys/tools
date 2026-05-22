import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.change-alphabet.title'),
  path: '/change-alphabet',
  description: translate('tools.change-alphabet.description'),
  keywords: ['change-alphabet'],
  component: () => import('./change-alphabet.vue'),
  icon: AbcRound,
});
