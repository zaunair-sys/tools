import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Highlight Text',
  path: '/highlight-tool',
  description: 'Highlight letters, words, patterns, sentences. Visualize structure.',
  keywords: ['highlight-letters', 'highlight-words', 'highlight-patterns', 'highlight-sentences', 'visualize-structure'],
  component: () => import('./highlight-tool.vue'),
  icon: AbcRound,
});
