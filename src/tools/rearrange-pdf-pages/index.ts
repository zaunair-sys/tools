import { ArrowsSort } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.rearrange-pdf-pages.title'),
  path: '/rearrange-pdf-pages',
  description: translate('tools.rearrange-pdf-pages.description'),
  keywords: ['pdf', 'rearrange', 'reorder', 'pages', 'organize', 'sort'],
  component: () => import('./rearrange-pdf-pages.vue'),
  icon: ArrowsSort,
  createdAt: new Date('2024-06-01'),
});
