import { Droplet } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.add-watermark.title'),
  path: '/add-watermark',
  description: translate('tools.add-watermark.description'),
  keywords: ['pdf', 'watermark', 'add watermark', 'stamp', 'overlay', 'protect'],
  component: () => import('./add-watermark.vue'),
  icon: Droplet,
  createdAt: new Date('2024-06-01'),
});
