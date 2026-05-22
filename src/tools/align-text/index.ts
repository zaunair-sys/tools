import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.align-text.title'),
  path: '/align-text',
  description: translate('tools.align-text.description'),
  keywords: ['left-align', 'right-align', 'center', 'justify'],
  component: () => import('./align-text.vue'),
  icon: AbcRound,
});
