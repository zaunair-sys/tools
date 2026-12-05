import { Speakerphone } from '@vicons/tabler';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Text to NATO alphabet',
  path: '/text-to-nato-alphabet',
  description: 'Transform text into the NATO phonetic alphabet for oral transmission.',
  keywords: ['string', 'nato', 'alphabet', 'phonetic', 'oral', 'transmission'],
  component: () => import('./text-to-nato-alphabet.vue'),
  icon: Speakerphone,
});
