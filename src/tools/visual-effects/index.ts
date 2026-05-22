import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.visual-effects.title'),
  path: '/visual-effects',
  description: translate('tools.visual-effects.description'),
  keywords: ['zalgo', 'undo-zalgo', 'glitch', 'scroll-text', 'marquee', 'zigzag', 'draw-box'],
  component: () => import('./visual-effects.vue'),
  icon: AbcRound,
});
