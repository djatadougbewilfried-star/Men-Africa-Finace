import { MetadataRoute } from 'next';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://men-africa-company.com';

export default function sitemap(): MetadataRoute.Sitemap {
    const routes = [
        '',
        '/services',
        '/services/finance',
        '/services/industrie',
        '/services/commerce',
        '/about',
        '/contact',
        '/blog',
    ];

    const locales = ['fr', 'en'];

    const sitemap: MetadataRoute.Sitemap = [];

    routes.forEach((route) => {
        locales.forEach((locale) => {
            sitemap.push({
                url: `${baseUrl}/${locale}${route}`,
                lastModified: new Date(),
                changeFrequency: 'weekly',
                priority: route === '' ? 1 : 0.8,
            });
        });
    });

    return sitemap;
}
