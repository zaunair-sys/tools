import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Extract Text Fragment',
  path: '/extract-fragment',
  description: 'Extract text between start and end markers.',
  keywords: ['extract-fragment'],
  component: () => import('./extract-fragment.vue'),
  icon: AbcRound,
});
