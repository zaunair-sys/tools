import { Binary } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'IPv4 address converter',
  path: '/ipv4-address-converter',
  description: 'Convert an IP address into decimal, binary, hexadecimal, or even an IPv6 representation of it.',
  keywords: ['ipv4', 'address', 'converter', 'decimal', 'hexadecimal', 'binary', 'ipv6'],
  component: () => import('./ipv4-address-converter.vue'),
  icon: Binary,
  createdAt: new Date('2023-04-08'),
});
