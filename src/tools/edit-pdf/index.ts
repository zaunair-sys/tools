import { Edit } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Edit PDF',
  path: '/edit-pdf',
  description: 'Add text annotations to any page of a PDF file.',
  keywords: ['pdf', 'edit', 'annotate', 'text', 'modify'],
  component: () => import('./edit-pdf.vue'),
  icon: Edit,
  createdAt: new Date('2024-06-01'),
});
