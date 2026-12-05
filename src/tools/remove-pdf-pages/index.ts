import { TrashX } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Remove PDF pages',
  path: '/remove-pdf-pages',
  description: 'Remove specific pages from a PDF file.',
  keywords: ['pdf', 'remove', 'delete', 'pages', 'extract'],
  component: () => import('./remove-pdf-pages.vue'),
  icon: TrashX,
  createdAt: new Date('2024-06-01'),
});
