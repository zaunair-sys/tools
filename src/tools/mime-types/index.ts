import { World } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'MIME types',
  path: '/mime-types',
  description: 'Convert MIME types to file extensions and vice-versa.',
  keywords: ['mime', 'types', 'extension', 'content', 'type'],
  component: () => import('./mime-types.vue'),
  icon: World,
});
