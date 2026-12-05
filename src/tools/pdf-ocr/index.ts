import { defineTool } from '../tool';

import TextRecognitionIcon from '~icons/mdi/text-recognition';

export const tool = defineTool({
  name: 'PDF OCR',
  path: '/pdf-ocr',
  description: 'Extract text content from text-based PDF files using client-side processing.',
  keywords: ['pdf', 'ocr', 'text', 'extract', 'recognize', 'scan'],
  component: () => import('./pdf-ocr.vue'),
  icon: TextRecognitionIcon,
  createdAt: new Date('2024-06-01'),
});
