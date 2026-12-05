import { Lock } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Encrypt / decrypt text',
  path: '/encryption',
  description: 'Encrypt clear text and decrypt ciphertext using crypto algorithms like AES, TripleDES, Rabbit or RC4.',
  keywords: ['cypher', 'encipher', 'text', 'AES', 'TripleDES', 'Rabbit', 'RC4'],
  component: () => import('./encryption.vue'),
  icon: Lock,
  redirectFrom: ['/cypher'],
});
