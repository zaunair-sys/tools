import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.join-text.title'),
  path: '/join-text',
  description: translate('tools.join-text.description'),
  keywords: ['join'],
  component: () => import('./join-text.vue'),
  icon: AbcRound,
});
