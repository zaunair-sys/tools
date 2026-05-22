import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.indent-text.title'),
  path: '/indent-text',
  description: translate('tools.indent-text.description'),
  keywords: ['indent', 'unindent'],
  component: () => import('./indent-text.vue'),
  icon: AbcRound,
});
