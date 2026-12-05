import { defineTool } from '../tool';

import FileSearchIcon from '~icons/mdi/file-search-outline';

export const tool = defineTool({
  name: 'Extract PDF images',
  path: '/extract-pdf-images',
  description: 'Extract all embedded images from a PDF file and download them individually.',
  keywords: ['pdf', 'extract', 'images', 'photos', 'pictures'],
  component: () => import('./extract-pdf-images.vue'),
  icon: FileSearchIcon,
  createdAt: new Date('2024-06-01'),
});
