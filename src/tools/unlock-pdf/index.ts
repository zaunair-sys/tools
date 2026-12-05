import { LockOpen } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Unlock PDF',
  path: '/unlock-pdf',
  description: 'Remove password protection from an encrypted PDF file.',
  keywords: ['pdf', 'unlock', 'password', 'decrypt', 'remove password'],
  component: () => import('./unlock-pdf.vue'),
  icon: LockOpen,
  createdAt: new Date('2024-06-01'),
});
