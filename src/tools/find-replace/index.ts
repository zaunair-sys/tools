import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.find-replace.title'),
  path: '/find-replace',
  description: translate('tools.find-replace.description'),
  keywords: ['find-replace'],
  component: () => import('./find-replace.vue'),
  icon: AbcRound,
});
