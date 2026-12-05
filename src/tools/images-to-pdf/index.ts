import { Photo } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Images to PDF',
  path: '/images-to-pdf',
  description: 'Convert multiple images (PNG, JPG) into a single PDF file with customizable page size and orientation.',
  keywords: ['pdf', 'images', 'convert', 'jpg', 'png', 'image to pdf', 'converter'],
  component: () => import('./images-to-pdf.vue'),
  icon: Photo,
  createdAt: new Date('2024-06-01'),
});
