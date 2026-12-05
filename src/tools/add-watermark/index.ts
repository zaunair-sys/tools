import { Droplet } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Add watermark',
  path: '/add-watermark',
  description: 'Add a text watermark to every page of a PDF file with adjustable opacity, rotation, and position.',
  keywords: ['pdf', 'watermark', 'add watermark', 'stamp', 'overlay', 'protect'],
  component: () => import('./add-watermark.vue'),
  icon: Droplet,
  createdAt: new Date('2024-06-01'),
});
