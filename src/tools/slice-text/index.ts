import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.slice-text.title'),
  path: '/slice-text',
  description: translate('tools.slice-text.description'),
  keywords: ['slice'],
  component: () => import('./slice-text.vue'),
  icon: AbcRound,
});
