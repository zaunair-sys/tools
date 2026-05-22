import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.vowels-consonants.title'),
  path: '/vowels-consonants',
  description: translate('tools.vowels-consonants.description'),
  keywords: ['duplicate-vowels', 'remove-vowels', 'duplicate-consonants', 'remove-consonants'],
  component: () => import('./vowels-consonants.vue'),
  icon: AbcRound,
});
