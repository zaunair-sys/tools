import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.trim-text.title'),
  path: '/trim-text',
  description: translate('tools.trim-text.description'),
  keywords: ['trim'],
  component: () => import('./trim-text.vue'),
  icon: AbcRound,
});
