import { defineTool } from '../tool';

import { LayersIntersect } from '@vicons/tabler';

export const tool = defineTool({
  name: 'PDF overlay',
  path: '/pdf-overlay',
  description: 'Overlay one PDF onto another. Choose how overlay pages map to base pages.',
  keywords: ['pdf', 'overlay', 'merge', 'superimpose', 'combine'],
  component: () => import('./pdf-overlay.vue'),
  icon: LayersIntersect,
  createdAt: new Date('2024-06-01'),
});
