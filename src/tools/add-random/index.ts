import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Add Random to Text',
  path: '/add-random',
  description: 'Add random words, random letters, or introduce errors in text.',
  keywords: ['add-random-words', 'add-random-letters', 'introduce-errors'],
  component: () => import('./add-random.vue'),
  icon: AbcRound,
});
