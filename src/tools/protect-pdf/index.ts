import { Lock } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Protect PDF',
  path: '/protect-pdf',
  description: 'Encrypt and password-protect a PDF file to restrict access.',
  keywords: ['pdf', 'protect', 'password', 'encrypt', 'secure', 'lock'],
  component: () => import('./protect-pdf.vue'),
  icon: Lock,
  createdAt: new Date('2024-06-01'),
});
