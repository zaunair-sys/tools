import { FilePlus } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.create-pdf.title'),
  path: '/create-pdf',
  description: translate('tools.create-pdf.description'),
  keywords: ['pdf', 'create', 'generate', 'text', 'document', 'writer'],
  component: () => import('./create-pdf.vue'),
  icon: FilePlus,
  createdAt: new Date('2024-06-01'),
});
