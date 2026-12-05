import { AbcRound } from '@vicons/material';
import { defineTool } from '../tool';


export const tool = defineTool({
  name: 'Palindrome Tool',
  path: '/palindrome-tool',
  description: 'Create a palindrome from text or check if text is a palindrome.',
  keywords: ['create-palindrome', 'check-palindrome'],
  component: () => import('./palindrome-tool.vue'),
  icon: AbcRound,
});
