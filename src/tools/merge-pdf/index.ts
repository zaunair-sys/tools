import { FileDownload } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.merge-pdf.title'),
  path: '/merge-pdf',
  description: translate('tools.merge-pdf.description'),
  keywords: ['pdf', 'merge', 'combine', 'join', 'concatenate'],
  component: () => import('./merge-pdf.vue'),
  icon: FileDownload,
  createdAt: new Date('2024-06-01'),
});
