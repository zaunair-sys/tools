import { TrashX } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.remove-pdf-pages.title'),
  path: '/remove-pdf-pages',
  description: translate('tools.remove-pdf-pages.description'),
  keywords: ['pdf', 'remove', 'delete', 'pages', 'extract'],
  component: () => import('./remove-pdf-pages.vue'),
  icon: TrashX,
  createdAt: new Date('2024-06-01'),
});
