import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Random Text',
  path: '/random-text',
  description: 'Generate random text of specified length using a charset.',
  keywords: ['random-text'],
  component: () => import('./random-text.vue'),
  icon: AbcRound,
});
