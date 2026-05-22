import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.regexp-text.title'),
  path: '/regexp-text',
  description: translate('tools.regexp-text.description'),
  keywords: ['generate-regexp', 'regexp-matches', 'test-regexp'],
  component: () => import('./regexp-text.vue'),
  icon: AbcRound,
});
