import { Signature } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.sign-pdf.title'),
  path: '/sign-pdf',
  description: translate('tools.sign-pdf.description'),
  keywords: ['pdf', 'sign', 'signature', 'draw', 'canvas'],
  component: () => import('./sign-pdf.vue'),
  icon: Signature,
  createdAt: new Date('2024-06-01'),
});
