import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Change Alphabet',
  path: '/change-alphabet',
  description: 'Replace characters from one alphabet to another.',
  keywords: ['change-alphabet'],
  component: () => import('./change-alphabet.vue'),
  icon: AbcRound,
});
