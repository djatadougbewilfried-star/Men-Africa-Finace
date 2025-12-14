export type ServiceCategory = 'finance' | 'industrie' | 'commerce';

export interface ServiceData {
    id: ServiceCategory;
    translationKey: string;
    icon: string;
    heroImage: string;
    features: string[];
}

export const servicesData: Record<ServiceCategory, ServiceData> = {
    finance: {
        id: 'finance',
        translationKey: 'finance',
        icon: 'financeIcon',
        heroImage: '/images/finance-hero.jpg',
        features: ['projectFinancing', 'investment', 'consulting', 'credit'],
    },
    industrie: {
        id: 'industrie',
        translationKey: 'industrie',
        icon: 'industrieIcon',
        heroImage: '/images/industry-hero.jpg',
        features: ['concrete', 'aggregates', 'construction', 'delivery'],
    },
    commerce: {
        id: 'commerce',
        translationKey: 'commerce',
        icon: 'commerceIcon',
        heroImage: '/images/trade-hero.jpg',
        features: ['import', 'wholesale', 'logistics', 'supply'],
    },
};
