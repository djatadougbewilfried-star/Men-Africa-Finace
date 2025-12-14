import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Men Africa Company',
        short_name: 'Men Africa',
        description: 'Finance, Industrie, Commerce en Afrique de l\'Ouest',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#0A2540',
        icons: [
            {
                src: '/favicon.ico',
                sizes: 'any',
                type: 'image/x-icon',
            },
        ],
    };
}
