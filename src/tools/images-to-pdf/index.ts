import { Photo } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.images-to-pdf.title'),
  path: '/images-to-pdf',
  description: translate('tools.images-to-pdf.description'),
  keywords: ['pdf', 'images', 'convert', 'jpg', 'png', 'image to pdf', 'converter'],
  component: () => import('./images-to-pdf.vue'),
  icon: Photo,
  createdAt: new Date('2024-06-01'),
});
