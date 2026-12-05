import { FileZip } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Compress PDF',
  path: '/compress-pdf',
  description: 'Compress PDF files by reducing image sizes and removing unnecessary data.',
  keywords: ['pdf', 'compress', 'reduce', 'size', 'compact', 'optimize'],
  component: () => import('./compress-pdf.vue'),
  icon: FileZip,
  createdAt: new Date('2024-06-01'),
});
