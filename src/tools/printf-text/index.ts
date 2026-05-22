import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.printf-text.title'),
  path: '/printf-text',
  description: translate('tools.printf-text.description'),
  keywords: ['printf'],
  component: () => import('./printf-text.vue'),
  icon: AbcRound,
});
