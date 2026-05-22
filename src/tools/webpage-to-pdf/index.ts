import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import { World } from '@vicons/tabler';

export const tool = defineTool({
  name: translate('tools.webpage-to-pdf.title'),
  path: '/webpage-to-pdf',
  description: translate('tools.webpage-to-pdf.description'),
  keywords: ['webpage', 'pdf', 'convert', 'print', 'save'],
  component: () => import('./webpage-to-pdf.vue'),
  icon: World,
  createdAt: new Date('2024-06-01'),
});
