import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.text-ngrams.title'),
  path: '/text-ngrams',
  description: translate('tools.text-ngrams.description'),
  keywords: ['unigrams', 'bigrams', 'ngrams', 'skipgrams'],
  component: () => import('./text-ngrams.vue'),
  icon: AbcRound,
});
