import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Rotate / Flip Text',
  path: '/rotate-flip',
  description: 'Rotate text or flip it vertically.',
  keywords: ['rotate', 'flip'],
  component: () => import('./rotate-flip.vue'),
  icon: AbcRound,
});
