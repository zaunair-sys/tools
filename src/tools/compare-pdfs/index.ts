import { FileDiff } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Compare PDFs',
  path: '/compare-pdfs',
  description: 'Compare two PDF files side by side and see the differences in text content.',
  keywords: ['pdf', 'compare', 'diff', 'difference', 'text'],
  component: () => import('./compare-pdfs.vue'),
  icon: FileDiff,
  createdAt: new Date('2024-06-01'),
});
