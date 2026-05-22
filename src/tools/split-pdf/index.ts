import { Separator } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.split-pdf.title'),
  path: '/split-pdf',
  description: translate('tools.split-pdf.description'),
  keywords: ['pdf', 'split', 'divide', 'separate', 'extract'],
  component: () => import('./split-pdf.vue'),
  icon: Separator,
  createdAt: new Date('2024-06-01'),
});
