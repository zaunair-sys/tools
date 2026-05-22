import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.font-styles.title'),
  path: '/font-styles',
  description: translate('tools.font-styles.description'),
  keywords: ['underline', 'strikethrough', 'bold', 'italic', 'cursive', 'superscript', 'subscript', 'tiny-text', 'change-font', 'remove-fancy-font'],
  component: () => import('./font-styles.vue'),
  icon: AbcRound,
});
