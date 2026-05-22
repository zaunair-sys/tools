import { FileZip } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.compress-pdf.title'),
  path: '/compress-pdf',
  description: translate('tools.compress-pdf.description'),
  keywords: ['pdf', 'compress', 'reduce', 'size', 'compact', 'optimize'],
  component: () => import('./compress-pdf.vue'),
  icon: FileZip,
  createdAt: new Date('2024-06-01'),
});
