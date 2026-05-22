import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.highlight-tool.title'),
  path: '/highlight-tool',
  description: translate('tools.highlight-tool.description'),
  keywords: ['highlight-letters', 'highlight-words', 'highlight-patterns', 'highlight-sentences', 'visualize-structure'],
  component: () => import('./highlight-tool.vue'),
  icon: AbcRound,
});
