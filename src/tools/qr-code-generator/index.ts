import { Qrcode } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'QR Code generator',
  path: '/qrcode-generator',
  description: 'Generate and download a QR code for a URL (or just plain text), and customize the background and foreground colors.',
  keywords: ['qr', 'code', 'generator', 'square', 'color', 'link', 'low', 'medium', 'quartile', 'high', 'transparent'],
  component: () => import('./qr-code-generator.vue'),
  icon: Qrcode,
});
