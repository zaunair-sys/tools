import { LetterCaseToggle } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Case converter',
  path: '/case-converter',
  description: 'Transform the case of a string and choose between different formats',
  keywords: [
    'case',
    'converter',
    'camelCase',
    'capitalCase',
    'constantCase',
    'dotCase',
    'headerCase',
    'noCase',
    'paramCase',
    'pascalCase',
    'pathCase',
    'sentenceCase',
    'snakeCase',
  ],
  component: () => import('./case-converter.vue'),
  icon: LetterCaseToggle,
});
