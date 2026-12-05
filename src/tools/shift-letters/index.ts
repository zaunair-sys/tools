import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Shift Letters',
  path: '/shift-letters',
  description: 'Increment or decrement letters in text.',
  keywords: ['increment-letters', 'decrement-letters'],
  component: () => import('./shift-letters.vue'),
  icon: AbcRound,
});
