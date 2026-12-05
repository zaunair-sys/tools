import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Truncate Text',
  path: '/truncate-text',
  description: 'Truncate text to a specified length.',
  keywords: ['truncate'],
  component: () => import('./truncate-text.vue'),
  icon: AbcRound,
});
