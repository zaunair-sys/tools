import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Text Sentences',
  path: '/text-sentences',
  description: 'Manipulate sentences: reverse, duplicate, remove, sort, randomize, filter.',
  keywords: ['reverse-sentences', 'duplicate-sentences', 'remove-sentences', 'sort-sentences', 'randomize-sentences', 'filter-sentences'],
  component: () => import('./text-sentences.vue'),
  icon: AbcRound,
});
