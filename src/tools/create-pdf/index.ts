import { FilePlus } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Create PDF',
  path: '/create-pdf',
  description: 'Create a PDF document from text content with customizable page size and font size.',
  keywords: ['pdf', 'create', 'generate', 'text', 'document', 'writer'],
  component: () => import('./create-pdf.vue'),
  icon: FilePlus,
  createdAt: new Date('2024-06-01'),
});
