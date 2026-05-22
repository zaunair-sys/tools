import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.reverse-text.title'),
  path: '/reverse-text',
  description: translate('tools.reverse-text.description'),
  keywords: ['reverse'],
  component: () => import('./reverse-text.vue'),
  icon: AbcRound,
});
