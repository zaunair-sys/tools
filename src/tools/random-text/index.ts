import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.random-text.title'),
  path: '/random-text',
  description: translate('tools.random-text.description'),
  keywords: ['random-text'],
  component: () => import('./random-text.vue'),
  icon: AbcRound,
});
