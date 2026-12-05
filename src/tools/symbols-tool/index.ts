import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Symbols',
  path: '/symbols-tool',
  description: 'Insert, add, or remove symbols in text.',
  keywords: ['insert-symbols', 'add-symbols-around', 'add-symbols-around-words', 'remove-symbols-around-words', 'remove-random-symbols', 'sort-symbols'],
  component: () => import('./symbols-tool.vue'),
  icon: AbcRound,
});
