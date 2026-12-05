import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Printf Text',
  path: '/printf-text',
  description: 'Format text using a printf-style template (use %s).',
  keywords: ['printf'],
  component: () => import('./printf-text.vue'),
  icon: AbcRound,
});
