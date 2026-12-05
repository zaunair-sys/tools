import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Letters ↔ Digits',
  path: '/letters-digits',
  description: 'Convert between letters, digits, and number words.',
  keywords: ['letters-to-digits', 'digits-to-letters', 'replace-words-digits', 'replace-digits-words'],
  component: () => import('./letters-digits.vue'),
  icon: AbcRound,
});
