import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Slice Text',
  path: '/slice-text',
  description: 'Extract a portion of text by start and end positions.',
  keywords: ['slice'],
  component: () => import('./slice-text.vue'),
  icon: AbcRound,
});
