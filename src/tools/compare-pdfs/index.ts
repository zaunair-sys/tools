import { FileDiff } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.compare-pdfs.title'),
  path: '/compare-pdfs',
  description: translate('tools.compare-pdfs.description'),
  keywords: ['pdf', 'compare', 'diff', 'difference', 'text'],
  component: () => import('./compare-pdfs.vue'),
  icon: FileDiff,
  createdAt: new Date('2024-06-01'),
});
