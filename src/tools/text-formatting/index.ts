import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Text Formatting',
  path: '/text-formatting',
  description: 'Line breaks, spacing, tabs, commas, columns.',
  keywords: ['add-line-breaks', 'remove-line-breaks', 'replace-line-breaks', 'normalize-line-breaks', 'fix-paragraph-spacing', 'increase-spacing', 'normalize-spacing', 'replace-spaces', 'spaces-to-newlines', 'newlines-to-spaces', 'spaces-to-tabs', 'tabs-to-spaces', 'comma-to-newline', 'newline-to-comma', 'column-to-comma', 'comma-to-column', 'commas-to-spaces', 'spaces-to-commas', 'replace-commas', 'nice-columns', 'columns-to-text'],
  component: () => import('./text-formatting.vue'),
  icon: AbcRound,
});
