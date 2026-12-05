import { Signature } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Sign PDF',
  path: '/sign-pdf',
  description: 'Draw or upload your signature and add it to any page of a PDF file.',
  keywords: ['pdf', 'sign', 'signature', 'draw', 'canvas'],
  component: () => import('./sign-pdf.vue'),
  icon: Signature,
  createdAt: new Date('2024-06-01'),
});
