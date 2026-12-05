import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Reverse Text',
  path: '/reverse-text',
  description: 'Reverse the characters in your text.',
  keywords: ['reverse'],
  component: () => import('./reverse-text.vue'),
  icon: AbcRound,
});
