import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.text-paragraphs.title'),
  path: '/text-paragraphs',
  description: translate('tools.text-paragraphs.description'),
  keywords: ['reverse-paragraphs', 'randomize-paragraphs', 'sort-paragraphs', 'filter-paragraphs'],
  component: () => import('./text-paragraphs.vue'),
  icon: AbcRound,
});
