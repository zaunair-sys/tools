import { Code } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Escape HTML entities',
  path: '/html-entities',
  description: 'Escape or unescape HTML entities (replace characters like <,>, &, " and \\' with their HTML version)',
  keywords: ['html', 'entities', 'escape', 'unescape', 'special', 'characters', 'tags'],
  component: () => import('./html-entities.vue'),
  icon: Code,
});
