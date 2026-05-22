import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.text-quotes.title'),
  path: '/text-quotes',
  description: translate('tools.text-quotes.description'),
  keywords: ['add-quotes-text', 'remove-quotes-text', 'add-quotes-words', 'remove-quotes-words', 'add-quotes-lines', 'remove-quotes-lines'],
  component: () => import('./text-quotes.vue'),
  icon: AbcRound,
});
