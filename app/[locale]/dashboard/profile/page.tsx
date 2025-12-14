'use client';

import { useTranslations } from 'next-intl';
import { Card, CardBody, Input, Button } from '@/components/ui';

export default function ProfilePage() {
    // We can use the same translations or generic ones
    // For specific dashboard translations, we assume they exist or fallback

    // Mock user data
    const user = {
        firstName: 'Jean',
        lastName: 'Dupont',
        email: 'jean.dupont@example.com',
        phone: '+225 07 07 07 07 07',
        company: 'ABC Construction',
        address: 'Abidjan, Cocody'
    };

    return (
        <div className="max-w-4xl">
            <h1 className="text-2xl font-bold mb-6">Mon Profil</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Profile Card */}
                <div className="md:col-span-1">
                    <Card variant="default">
                        <CardBody className="p-6 text-center">
                            <div className="w-24 h-24 bg-primary text-white text-3xl font-bold rounded-full flex items-center justify-center mx-auto mb-4">
                                JD
                            </div>
                            <h2 className="text-xl font-bold">{user.firstName} {user.lastName}</h2>
                            <p className="text-gray-500 mb-4">{user.company}</p>
                            <Button variant="outline" size="sm" fullWidth>Changer l'avatar</Button>
                        </CardBody>
                    </Card>
                </div>

                {/* Details Form */}
                <div className="md:col-span-2">
                    <Card variant="default">
                        <CardBody className="p-6">
                            <h3 className="text-lg font-bold mb-6">Informations Personnelles</h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input label="Prénom" defaultValue={user.firstName} />
                                    <Input label="Nom" defaultValue={user.lastName} />
                                </div>
                                <Input label="Email" type="email" defaultValue={user.email} disabled hint="Contactez le support pour changer l'email" />
                                <Input label="Téléphone" defaultValue={user.phone} />
                                <Input label="Entreprise" defaultValue={user.company} />
                                <Input label="Adresse" defaultValue={user.address} />

                                <div className="pt-4 flex justify-end gap-4">
                                    <Button variant="ghost">Annuler</Button>
                                    <Button variant="primary">Enregistrer</Button>
                                </div>
                            </form>
                        </CardBody>
                    </Card>

                    <div className="mt-8">
                        <Card variant="bordered" className="border-red-200 bg-red-50">
                            <CardBody className="p-6">
                                <h3 className="text-red-600 font-bold mb-2">Zone de Danger</h3>
                                <p className="text-gray-600 text-sm mb-4">La suppression de votre compte est irréversible.</p>
                                <Button variant="danger" size="sm">Supprimer mon compte</Button>
                            </CardBody>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
