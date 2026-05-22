import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import { Photo } from '@vicons/tabler';

export const tool = defineTool({
  name: translate('tools.pdf-to-images.title'),
  path: '/pdf-to-images',
  description: translate('tools.pdf-to-images.description'),
  keywords: ['pdf', 'images', 'convert', 'png', 'jpeg', 'pages'],
  component: () => import('./pdf-to-images.vue'),
  icon: Photo,
  createdAt: new Date('2024-06-01'),
});
