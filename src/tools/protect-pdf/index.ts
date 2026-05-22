import { Lock } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.protect-pdf.title'),
  path: '/protect-pdf',
  description: translate('tools.protect-pdf.description'),
  keywords: ['pdf', 'protect', 'password', 'encrypt', 'secure', 'lock'],
  component: () => import('./protect-pdf.vue'),
  icon: Lock,
  createdAt: new Date('2024-06-01'),
});
