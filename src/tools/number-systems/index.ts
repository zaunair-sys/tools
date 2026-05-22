import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.number-systems.title'),
  path: '/number-systems',
  description: translate('tools.number-systems.description'),
  keywords: ['text-to-binary', 'binary-to-text', 'text-to-octal', 'octal-to-text', 'text-to-decimal', 'decimal-to-text', 'text-to-hex', 'hex-to-text'],
  component: () => import('./number-systems.vue'),
  icon: AbcRound,
});
