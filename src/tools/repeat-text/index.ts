import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.repeat-text.title'),
  path: '/repeat-text',
  description: translate('tools.repeat-text.description'),
  keywords: ['repeat'],
  component: () => import('./repeat-text.vue'),
  icon: AbcRound,
});
