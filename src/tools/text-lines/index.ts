import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Text Lines',
  path: '/text-lines',
  description: 'Manipulate text lines: sort, filter, number, add prefix/suffix, and more.',
  keywords: ['add-prefix-lines', 'add-suffix-lines', 'remove-prefix-lines', 'remove-suffix-lines', 'remove-empty-lines', 'remove-duplicate-lines', 'filter-lines', 'sort-lines', 'reverse-lines', 'randomize-lines', 'add-line-numbers', 'remove-line-numbers', 'count-lines', 'unwrap-lines'],
  component: () => import('./text-lines.vue'),
  icon: AbcRound,
});
