import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Split Text',
  path: '/split-text',
  description: 'Split text into parts using a delimiter.',
  keywords: ['split'],
  component: () => import('./split-text.vue'),
  icon: AbcRound,
});
