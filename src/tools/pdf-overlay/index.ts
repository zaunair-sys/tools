import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import { LayersIntersect } from '@vicons/tabler';

export const tool = defineTool({
  name: translate('tools.pdf-overlay.title'),
  path: '/pdf-overlay',
  description: translate('tools.pdf-overlay.description'),
  keywords: ['pdf', 'overlay', 'merge', 'superimpose', 'combine'],
  component: () => import('./pdf-overlay.vue'),
  icon: LayersIntersect,
  createdAt: new Date('2024-06-01'),
});
