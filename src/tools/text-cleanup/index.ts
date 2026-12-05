import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Text Cleanup',
  path: '/text-cleanup',
  description: 'Clean text: remove extra spaces, whitespace, punctuation, diacritics, censor, anonymize.',
  keywords: ['remove-extra-spaces', 'remove-whitespace', 'remove-punctuation', 'remove-diacritics', 'censor-words', 'anonymize', 'remove-letters'],
  component: () => import('./text-cleanup.vue'),
  icon: AbcRound,
});
