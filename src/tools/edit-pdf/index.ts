import { Edit } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.edit-pdf.title'),
  path: '/edit-pdf',
  description: translate('tools.edit-pdf.description'),
  keywords: ['pdf', 'edit', 'annotate', 'text', 'modify'],
  component: () => import('./edit-pdf.vue'),
  icon: Edit,
  createdAt: new Date('2024-06-01'),
});
