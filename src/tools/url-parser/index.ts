import { Unlink } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'URL parser',
  path: '/url-parser',
  description: 'Parse a URL into its separate constituent parts (protocol, origin, params, port, username-password, ...)',
  keywords: ['url', 'parser', 'protocol', 'origin', 'params', 'port', 'username', 'password', 'href'],
  component: () => import('./url-parser.vue'),
  icon: Unlink,
});
