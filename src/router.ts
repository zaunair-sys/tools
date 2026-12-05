import { createRouter, createWebHistory } from 'vue-router';
import { layouts } from './layouts/index';
import HomePage from './pages/Home.page.vue';
import NotFound from './pages/404.page.vue';
import About from './pages/About.vue';
import Contact from './pages/Contact.vue';
import PrivacyPolicy from './pages/PrivacyPolicy.vue';
import CookiePolicy from './pages/CookiePolicy.vue';
import TermsConditions from './pages/TermsConditions.vue';
import Disclaimer from './pages/Disclaimer.vue';
import FAQ from './pages/FAQ.vue';
import EditorialPolicy from './pages/EditorialPolicy.vue';
import AffiliateDisclosure from './pages/AffiliateDisclosure.vue';
import DMCACopyright from './pages/DMCACopyright.vue';
import { tools } from './tools';
import { config } from './config';
import { routes as demoRoutes } from './ui/demo/demo.routes';

const toolsRoutes = tools.map(({ path, name, component, ...config }) => ({
  path,
  name,
  component,
  meta: { isTool: true, layout: layouts.toolLayout, name, ...config },
}));
const toolsRedirectRoutes = tools
  .filter(({ redirectFrom }) => redirectFrom && redirectFrom.length > 0)
  .flatMap(
    ({ path, redirectFrom }) => redirectFrom?.map(redirectSource => ({ path: redirectSource, redirect: path })) ?? [],
  );

const router = createRouter({
  history: createWebHistory(config.app.baseUrl),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/about',
      name: 'about',
      component: About,
    },
    {
      path: '/contact',
      name: 'contact',
      component: Contact,
    },
    {
      path: '/privacy-policy',
      name: 'privacy-policy',
      component: PrivacyPolicy,
    },
    {
      path: '/cookie-policy',
      name: 'cookie-policy',
      component: CookiePolicy,
    },
    {
      path: '/terms-conditions',
      name: 'terms-conditions',
      component: TermsConditions,
    },
    {
      path: '/disclaimer',
      name: 'disclaimer',
      component: Disclaimer,
    },
    {
      path: '/faq',
      name: 'faq',
      component: FAQ,
    },
    {
      path: '/editorial-policy',
      name: 'editorial-policy',
      component: EditorialPolicy,
    },
    {
      path: '/affiliate-disclosure',
      name: 'affiliate-disclosure',
      component: AffiliateDisclosure,
    },
    {
      path: '/dmca-copyright',
      name: 'dmca-copyright',
      component: DMCACopyright,
    },
    ...toolsRoutes,
    ...toolsRedirectRoutes,
    ...(config.app.env === 'development' ? demoRoutes : []),
    { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
  ],
});

export default router;
