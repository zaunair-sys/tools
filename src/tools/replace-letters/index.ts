import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Replace Letters',
  path: '/replace-letters',
  description: 'Replace specific letters, vowels, or consonants in text.',
  keywords: ['replace-letters-in-text', 'replace-vowels', 'replace-consonants'],
  component: () => import('./replace-letters.vue'),
  icon: AbcRound,
});
