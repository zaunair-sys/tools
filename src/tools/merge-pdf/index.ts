import { FileDownload } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Merge PDF',
  path: '/merge-pdf',
  description: 'Combine multiple PDF files into a single PDF document by merging them together.',
  keywords: ['pdf', 'merge', 'combine', 'join', 'concatenate'],
  component: () => import('./merge-pdf.vue'),
  icon: FileDownload,
  createdAt: new Date('2024-06-01'),
});
