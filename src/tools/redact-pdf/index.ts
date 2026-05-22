import { Eraser } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.redact-pdf.title'),
  path: '/redact-pdf',
  description: translate('tools.redact-pdf.description'),
  keywords: ['pdf', 'redact', 'black', 'censor', 'hide', 'remove'],
  component: () => import('./redact-pdf.vue'),
  icon: Eraser,
  createdAt: new Date('2024-06-01'),
});
