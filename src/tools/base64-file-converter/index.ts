import { FileDigit } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Base64 file converter',
  path: '/base64-file-converter',
  description: 'Convert a string, file, or image into its base64 representation.',
  keywords: ['base64', 'converter', 'upload', 'image', 'file', 'conversion', 'web', 'data', 'format'],
  component: () => import('./base64-file-converter.vue'),
  icon: FileDigit,
});
