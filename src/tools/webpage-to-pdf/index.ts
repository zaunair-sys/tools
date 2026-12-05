import { defineTool } from '../tool';

import { World } from '@vicons/tabler';

export const tool = defineTool({
  name: 'Webpage to PDF',
  path: '/webpage-to-pdf',
  description: 'Save any webpage as a PDF using your browser\'s built-in print-to-PDF functionality.',
  keywords: ['webpage', 'pdf', 'convert', 'print', 'save'],
  component: () => import('./webpage-to-pdf.vue'),
  icon: World,
  createdAt: new Date('2024-06-01'),
});
