import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.fake-text.title'),
  path: '/fake-text',
  description: translate('tools.fake-text.description'),
  keywords: ['generate-fake-text', 'unfake-text', 'check-fake-text'],
  component: () => import('./fake-text.vue'),
  icon: AbcRound,
});
