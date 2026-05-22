import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.extract-fragment.title'),
  path: '/extract-fragment',
  description: translate('tools.extract-fragment.description'),
  keywords: ['extract-fragment'],
  component: () => import('./extract-fragment.vue'),
  icon: AbcRound,
});
