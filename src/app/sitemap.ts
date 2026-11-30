import { MetadataRoute } from 'next';
import { CORE_SERVICES, INDUSTRIES_LIST } from '@/data/apexData';
import { BLOG_ARTICLES } from '@/data/blogArticles';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://apex-core-eta.vercel.app';
  const lastModified = new Date();

  // Static routes
  const routes = [
    '',
    '/services',
    '/tools',
    '/industries',
    '/insights',
    '/blog',
    '/about',
    '/contact',
    '/contract',
    '/terms',
    '/privacy',
    '/lab',
    '/lab/audit',
    '/task-agents',
    '/dashboard',
    '/shorts-studio',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Dynamic services routes
  const serviceRoutes = CORE_SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // Dynamic industry routes
  const industryRoutes = INDUSTRIES_LIST.map((i) => ({
    url: `${baseUrl}/industries/${i.slug}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  // Dynamic blog articles routes
  const blogRoutes = BLOG_ARTICLES.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  return [...routes, ...serviceRoutes, ...industryRoutes, ...blogRoutes];
}
