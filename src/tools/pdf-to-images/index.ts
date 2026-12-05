import { defineTool } from '../tool';

import { Photo } from '@vicons/tabler';

export const tool = defineTool({
  name: 'PDF to images',
  path: '/pdf-to-images',
  description: 'Convert each page of a PDF file into an image (PNG or JPEG).',
  keywords: ['pdf', 'images', 'convert', 'png', 'jpeg', 'pages'],
  component: () => import('./pdf-to-images.vue'),
  icon: Photo,
  createdAt: new Date('2024-06-01'),
});
