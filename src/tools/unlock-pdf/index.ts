import { LockOpen } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.unlock-pdf.title'),
  path: '/unlock-pdf',
  description: translate('tools.unlock-pdf.description'),
  keywords: ['pdf', 'unlock', 'password', 'decrypt', 'remove password'],
  component: () => import('./unlock-pdf.vue'),
  icon: LockOpen,
  createdAt: new Date('2024-06-01'),
});
