import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Join Text',
  path: '/join-text',
  description: 'Join lines of text with a delimiter.',
  keywords: ['join'],
  component: () => import('./join-text.vue'),
  icon: AbcRound,
});
