import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.text-encode.title'),
  path: '/text-encode',
  description: translate('tools.text-encode.description'),
  keywords: ['url-encode', 'url-decode', 'html-encode', 'html-decode', 'base64-encode', 'base64-decode', 'json-stringify', 'json-parse', 'slash-escape', 'slash-unescape', 'rot13', 'rot47'],
  component: () => import('./text-encode.vue'),
  icon: AbcRound,
});
