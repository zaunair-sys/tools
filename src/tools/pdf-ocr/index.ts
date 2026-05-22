import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import TextRecognitionIcon from '~icons/mdi/text-recognition';

export const tool = defineTool({
  name: translate('tools.pdf-ocr.title'),
  path: '/pdf-ocr',
  description: translate('tools.pdf-ocr.description'),
  keywords: ['pdf', 'ocr', 'text', 'extract', 'recognize', 'scan'],
  component: () => import('./pdf-ocr.vue'),
  icon: TextRecognitionIcon,
  createdAt: new Date('2024-06-01'),
});
