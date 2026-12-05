import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Fake Text',
  path: '/fake-text',
  description: 'Generate lorem ipsum fake text, unfake it, or check if text is fake.',
  keywords: ['generate-fake-text', 'unfake-text', 'check-fake-text'],
  component: () => import('./fake-text.vue'),
  icon: AbcRound,
});
