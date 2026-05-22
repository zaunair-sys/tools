import { RotateClockwise } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.rotate-pdf.title'),
  path: '/rotate-pdf',
  description: translate('tools.rotate-pdf.description'),
  keywords: ['pdf', 'rotate', 'turn', 'orientation', 'landscape', 'portrait'],
  component: () => import('./rotate-pdf.vue'),
  icon: RotateClockwise,
  createdAt: new Date('2024-06-01'),
});
