import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.morse-code.title'),
  path: '/morse-code',
  description: translate('tools.morse-code.description'),
  keywords: ['morse', 'from-morse'],
  component: () => import('./morse-code.vue'),
  icon: AbcRound,
});
