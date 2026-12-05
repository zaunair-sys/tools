import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Trim Text',
  path: '/trim-text',
  description: 'Remove leading and trailing whitespace from text.',
  keywords: ['trim'],
  component: () => import('./trim-text.vue'),
  icon: AbcRound,
});
