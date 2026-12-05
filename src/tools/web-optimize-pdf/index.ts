import { Bolt } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Web optimize PDF',
  path: '/web-optimize-pdf',
  description: 'Optimize a PDF file for the web by removing metadata and compressing content.',
  keywords: ['pdf', 'optimize', 'compress', 'web', 'optimization', 'speed'],
  component: () => import('./web-optimize-pdf.vue'),
  icon: Bolt,
  createdAt: new Date('2024-06-01'),
});
