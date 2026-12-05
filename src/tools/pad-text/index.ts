import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Pad Text',
  path: '/pad-text',
  description: 'Left-pad or right-pad text with a character.',
  keywords: ['left-pad', 'right-pad'],
  component: () => import('./pad-text.vue'),
  icon: AbcRound,
});
