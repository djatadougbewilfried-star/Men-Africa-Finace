# Men Africa Company

Site web institutionnel et espace client pour **Men Africa Company**, spécialisée en Finance, Industrie et Commerce en Afrique de l'Ouest.

## 🛠 Stack Technique

- **Framework** : [Next.js 16](https://nextjs.org/) (App Router)
- **Langage** : [TypeScript](https://www.typescriptlang.org/)
- **Style** : [Tailwind CSS 4](https://tailwindcss.com/)
- **Base de données** : PostgreSQL (via [Supabase](https://supabase.com/))
- **ORM** : [Prisma](https://www.prisma.io/)
- **Authentification** : Supabase Auth
- **Internationalisation** : [next-intl](https://next-intl-docs.vercel.app/) (Français/Anglais)
- **Validation** : Zod + React Hook Form

## 🚀 Installation

### Prérequis
- Node.js 18+
- NPM ou Yarn

### Étapes

1.  **Cloner le dépôt**
    ```bash
    git clone https://github.com/djatadougbewilfried-star/Men-Africa-Finace.git
    cd men-africa-company
    ```

2.  **Installer les dépendances**
    ```bash
    npm install
    ```

3.  **Configurer l'environnement**
    Copiez le modèle de configuration et remplissez les clés API :
    ```bash
    cp env.config.txt .env.local
    ```
    *Note : Ne jamais commiter `.env.local` sur Git.*

4.  **Préparer la base de données**
    ```bash
    npx prisma generate
    # Si vous avez une DB connectée :
    # npx prisma db push
    ```

5.  **Lancer le serveur de développement**
    ```bash
    npm run dev
    ```
    Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🗂 Structure du Projet

```
men-africa-company/
├── app/                  # Pages et Route Handlers (Next.js App Router)
│   ├── [locale]/         # Routes internationalisées
│   └── api/              # API Routes (Backend)
├── components/           # Composants React
│   ├── ui/               # Composants de base (Button, Card, Input...)
│   ├── layout/           # Header, Footer, Sidebar
│   └── features/         # Composants métiers (Calculateur, Formulaires...)
├── lib/                  # Utilitaires et configurations
│   ├── prisma.ts         # Client Prisma
│   └── supabase/         # Client Supabase
├── messages/             # Fichiers de traduction (fr.json, en.json)
├── prisma/               # Schéma de base de données
└── public/               # Assets statiques (Images, Icons)
```

## 🚢 Déploiement

Le projet est optimisé pour un déploiement sur **Vercel**.

1.  Importez le dépôt Git sur Vercel.
2.  Ajoutez les variables d'environnement (copiez le contenu de `.env.local`).
3.  Lancez le déploiement.

## 🔒 Sécurité & Conformité

- **Headers** : Configuration stricte (HSTS, CSP, X-Frame) dans `next.config.ts`.
- **Base de données** : Utilisez le script `lib/supabase/rls_policies.sql` pour activer la sécurité (RLS) sur Supabase.
- **RGPD** : Bannière de consentement cookies et page de confidentialité incluses.

## 📄 Licence

© 2025 Men Africa Company. Tous droits réservés.
