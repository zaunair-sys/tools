import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Text N-grams',
  path: '/text-ngrams',
  description: 'Generate unigrams, bigrams, n-grams, and skip-grams.',
  keywords: ['unigrams', 'bigrams', 'ngrams', 'skipgrams'],
  component: () => import('./text-ngrams.vue'),
  icon: AbcRound,
});
