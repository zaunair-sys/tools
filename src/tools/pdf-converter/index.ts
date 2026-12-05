import { defineTool } from '../tool';

import { Exchange } from '@vicons/tabler';

export const tool = defineTool({
  name: 'PDF converter',
  path: '/pdf-converter',
  description: 'Convert PDF to text, HTML, or images, and convert text back to PDF.',
  keywords: ['pdf', 'converter', 'text', 'html', 'images', 'format'],
  component: () => import('./pdf-converter.vue'),
  icon: Exchange,
  createdAt: new Date('2024-06-01'),
});
