import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Indent / Unindent Text',
  path: '/indent-text',
  description: 'Add or remove indentation from text lines.',
  keywords: ['indent', 'unindent'],
  component: () => import('./indent-text.vue'),
  icon: AbcRound,
});
