import { RotateClockwise } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Rotate PDF',
  path: '/rotate-pdf',
  description: 'Rotate pages in a PDF file by 90, 180 or 270 degrees.',
  keywords: ['pdf', 'rotate', 'turn', 'orientation', 'landscape', 'portrait'],
  component: () => import('./rotate-pdf.vue'),
  icon: RotateClockwise,
  createdAt: new Date('2024-06-01'),
});
