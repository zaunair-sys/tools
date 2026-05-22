import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.url-slug.title'),
  path: '/url-slug',
  description: translate('tools.url-slug.description'),
  keywords: ['url-slug'],
  component: () => import('./url-slug.vue'),
  icon: AbcRound,
});
