import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Vowels & Consonants',
  path: '/vowels-consonants',
  description: 'Duplicate or remove vowels and consonants in text.',
  keywords: ['duplicate-vowels', 'remove-vowels', 'duplicate-consonants', 'remove-consonants'],
  component: () => import('./vowels-consonants.vue'),
  icon: AbcRound,
});
