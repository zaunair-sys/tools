import { ListNumbers } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.add-page-numbers.title'),
  path: '/add-page-numbers',
  description: translate('tools.add-page-numbers.description'),
  keywords: ['pdf', 'page numbers', 'numbering', 'pagination', 'add page numbers'],
  component: () => import('./add-page-numbers.vue'),
  icon: ListNumbers,
  createdAt: new Date('2024-06-01'),
});
