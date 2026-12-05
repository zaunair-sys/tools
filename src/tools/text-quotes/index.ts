import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Text Quotes',
  path: '/text-quotes',
  description: 'Add or remove quotes to/from text, words, or lines.',
  keywords: ['add-quotes-text', 'remove-quotes-text', 'add-quotes-words', 'remove-quotes-words', 'add-quotes-lines', 'remove-quotes-lines'],
  component: () => import('./text-quotes.vue'),
  icon: AbcRound,
});
