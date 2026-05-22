import { FileExport } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.extract-pdf-pages.title'),
  path: '/extract-pdf-pages',
  description: translate('tools.extract-pdf-pages.description'),
  keywords: ['pdf', 'extract', 'pages', 'extract pages', 'split', 'selection'],
  component: () => import('./extract-pdf-pages.vue'),
  icon: FileExport,
  createdAt: new Date('2024-06-01'),
});
