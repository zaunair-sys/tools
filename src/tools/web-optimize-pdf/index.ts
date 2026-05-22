import { Bolt } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.web-optimize-pdf.title'),
  path: '/web-optimize-pdf',
  description: translate('tools.web-optimize-pdf.description'),
  keywords: ['pdf', 'optimize', 'compress', 'web', 'optimization', 'speed'],
  component: () => import('./web-optimize-pdf.vue'),
  icon: Bolt,
  createdAt: new Date('2024-06-01'),
});
