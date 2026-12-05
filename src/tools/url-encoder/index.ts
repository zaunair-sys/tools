import { Link } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Encode/decode URL-formatted strings',
  path: '/url-encoder',
  description: 'Encode text to URL-encoded format (also known as "percent-encoded"), or decode from it.',
  keywords: ['url', 'encode', 'decode', 'percent', '%20', 'format'],
  component: () => import('./url-encoder.vue'),
  icon: Link,
});
