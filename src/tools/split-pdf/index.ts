import { Separator } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Split PDF',
  path: '/split-pdf',
  description: 'Split a PDF file into multiple single-page PDF documents.',
  keywords: ['pdf', 'split', 'divide', 'separate', 'extract'],
  component: () => import('./split-pdf.vue'),
  icon: Separator,
  createdAt: new Date('2024-06-01'),
});
