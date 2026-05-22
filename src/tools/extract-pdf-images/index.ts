import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import FileSearchIcon from '~icons/mdi/file-search-outline';

export const tool = defineTool({
  name: translate('tools.extract-pdf-images.title'),
  path: '/extract-pdf-images',
  description: translate('tools.extract-pdf-images.description'),
  keywords: ['pdf', 'extract', 'images', 'photos', 'pictures'],
  component: () => import('./extract-pdf-images.vue'),
  icon: FileSearchIcon,
  createdAt: new Date('2024-06-01'),
});
