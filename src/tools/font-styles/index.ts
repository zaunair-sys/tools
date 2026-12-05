import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Font Styles',
  path: '/font-styles',
  description: 'Apply font styles: underline, strikethrough, bold, italic, cursive, superscript, subscript, tiny.',
  keywords: ['underline', 'strikethrough', 'bold', 'italic', 'cursive', 'superscript', 'subscript', 'tiny-text', 'change-font', 'remove-fancy-font'],
  component: () => import('./font-styles.vue'),
  icon: AbcRound,
});
