import { Eraser } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Redact PDF',
  path: '/redact-pdf',
  description: 'Search for text in a PDF file and permanently redact it.',
  keywords: ['pdf', 'redact', 'black', 'censor', 'hide', 'remove'],
  component: () => import('./redact-pdf.vue'),
  icon: Eraser,
  createdAt: new Date('2024-06-01'),
});
