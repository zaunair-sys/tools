import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.palindrome-tool.title'),
  path: '/palindrome-tool',
  description: translate('tools.palindrome-tool.description'),
  keywords: ['create-palindrome', 'check-palindrome'],
  component: () => import('./palindrome-tool.vue'),
  icon: AbcRound,
});
