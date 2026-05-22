import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.pad-text.title'),
  path: '/pad-text',
  description: translate('tools.pad-text.description'),
  keywords: ['left-pad', 'right-pad'],
  component: () => import('./pad-text.vue'),
  icon: AbcRound,
});
