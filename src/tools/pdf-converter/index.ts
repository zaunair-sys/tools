import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import { Exchange } from '@vicons/tabler';

export const tool = defineTool({
  name: translate('tools.pdf-converter.title'),
  path: '/pdf-converter',
  description: translate('tools.pdf-converter.description'),
  keywords: ['pdf', 'converter', 'text', 'html', 'images', 'format'],
  component: () => import('./pdf-converter.vue'),
  icon: Exchange,
  createdAt: new Date('2024-06-01'),
});
