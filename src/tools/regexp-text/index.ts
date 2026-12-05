import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'RegExp Text',
  path: '/regexp-text',
  description: 'Generate text from pattern, extract matches, or test a pattern.',
  keywords: ['generate-regexp', 'regexp-matches', 'test-regexp'],
  component: () => import('./regexp-text.vue'),
  icon: AbcRound,
});
