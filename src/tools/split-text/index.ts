import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.split-text.title'),
  path: '/split-text',
  description: translate('tools.split-text.description'),
  keywords: ['split'],
  component: () => import('./split-text.vue'),
  icon: AbcRound,
});
