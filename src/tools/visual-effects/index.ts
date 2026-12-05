import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Visual Effects',
  path: '/visual-effects',
  description: 'Zalgo, glitch, scrolling text, marquee, zigzag, draw box around text.',
  keywords: ['zalgo', 'undo-zalgo', 'glitch', 'scroll-text', 'marquee', 'zigzag', 'draw-box'],
  component: () => import('./visual-effects.vue'),
  icon: AbcRound,
});
