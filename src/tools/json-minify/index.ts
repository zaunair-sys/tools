import { Braces } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'JSON minify',
  path: '/json-minify',
  description: 'Minify and compress your JSON by removing unnecessary whitespace.',
  keywords: ['json', 'minify', 'format'],
  component: () => import('./json-minify.vue'),
  icon: Braces,
});
