import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Find and Replace',
  path: '/find-replace',
  description: 'Find and replace text with optional regex support.',
  keywords: ['find-replace'],
  component: () => import('./find-replace.vue'),
  icon: AbcRound,
});
