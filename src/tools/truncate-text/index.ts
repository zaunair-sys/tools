import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.truncate-text.title'),
  path: '/truncate-text',
  description: translate('tools.truncate-text.description'),
  keywords: ['truncate'],
  component: () => import('./truncate-text.vue'),
  icon: AbcRound,
});
