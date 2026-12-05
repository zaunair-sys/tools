import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Align Text',
  path: '/align-text',
  description: 'Left-align, right-align, center, or justify text within a width.',
  keywords: ['left-align', 'right-align', 'center', 'justify'],
  component: () => import('./align-text.vue'),
  icon: AbcRound,
});
