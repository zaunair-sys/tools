import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Text Paragraphs',
  path: '/text-paragraphs',
  description: 'Manipulate paragraphs: reverse, randomize, sort, filter.',
  keywords: ['reverse-paragraphs', 'randomize-paragraphs', 'sort-paragraphs', 'filter-paragraphs'],
  component: () => import('./text-paragraphs.vue'),
  icon: AbcRound,
});
