import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Repeat Text',
  path: '/repeat-text',
  description: 'Repeat text a specified number of times.',
  keywords: ['repeat'],
  component: () => import('./repeat-text.vue'),
  icon: AbcRound,
});
