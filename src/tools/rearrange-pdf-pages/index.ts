import { ArrowsSort } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Rearrange PDF pages',
  path: '/rearrange-pdf-pages',
  description: 'Reorder pages in a PDF file by specifying a new page order.',
  keywords: ['pdf', 'rearrange', 'reorder', 'pages', 'organize', 'sort'],
  component: () => import('./rearrange-pdf-pages.vue'),
  icon: ArrowsSort,
  createdAt: new Date('2024-06-01'),
});
