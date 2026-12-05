import { ListNumbers } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Add page numbers',
  path: '/add-page-numbers',
  description: 'Add page numbers to a PDF file with customizable position, format, and starting number.',
  keywords: ['pdf', 'page numbers', 'numbering', 'pagination', 'add page numbers'],
  component: () => import('./add-page-numbers.vue'),
  icon: ListNumbers,
  createdAt: new Date('2024-06-01'),
});
