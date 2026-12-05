import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Morse Code',
  path: '/morse-code',
  description: 'Convert text to Morse code and Morse code to text.',
  keywords: ['morse', 'from-morse'],
  component: () => import('./morse-code.vue'),
  icon: AbcRound,
});
