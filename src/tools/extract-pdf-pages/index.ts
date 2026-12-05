import { FileExport } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Extract PDF pages',
  path: '/extract-pdf-pages',
  description: 'Extract specific pages from a PDF file and save them as a new PDF.',
  keywords: ['pdf', 'extract', 'pages', 'extract pages', 'split', 'selection'],
  component: () => import('./extract-pdf-pages.vue'),
  icon: FileExport,
  createdAt: new Date('2024-06-01'),
});
