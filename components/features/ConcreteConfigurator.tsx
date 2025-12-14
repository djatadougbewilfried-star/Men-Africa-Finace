'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button, Input, Card, CardBody, Badge, Select } from '@/components/ui';

interface Product {
    id: string;
    name: string;
    description: string;
    unit: string;
    image: string;
}

const PRODUCTS: Product[] = [
    { id: 'btn-b25', name: 'Béton B25', description: 'Pour dalles, fondations', unit: 'm3', image: '/images/concrete/b25.jpg' },
    { id: 'btn-b30', name: 'Béton B30', description: 'Pour poteaux, poutres', unit: 'm3', image: '/images/concrete/b30.jpg' },
    { id: 'agg-sable', name: 'Sable lagunaire', description: 'Sable fin pour mortier', unit: 'tonne', image: '/images/concrete/sand.jpg' },
    { id: 'agg-gravier', name: 'Gravier 5/15', description: 'Pour béton armé', unit: 'tonne', image: '/images/concrete/gravel.jpg' },
];

interface CartItem {
    productId: string;
    quantity: number;
}

export default function ConcreteConfigurator() {
    const t = useTranslations('configurator');
    const [cart, setCart] = useState<CartItem[]>([]);
    const [selectedProduct, setSelectedProduct] = useState<string>(PRODUCTS[0].id);
    const [quantity, setQuantity] = useState<number>(1);
    const [step, setStep] = useState<number>(1);

    const addToCart = () => {
        if (quantity > 0) {
            setCart([...cart, { productId: selectedProduct, quantity }]);
            setQuantity(1);
        }
    };

    const removeFromCart = (index: number) => {
        const newCart = [...cart];
        newCart.splice(index, 1);
        setCart(newCart);
    };

    const getProduct = (id: string) => PRODUCTS.find(p => p.id === id);

    const handleRequestQuote = () => {
        // Logic to send cart to quote API could go here
        // For now, redirect to contact or show success
        alert(t('cart.requestQuote') + ' (Demo)');
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Product Selection */}
            <div className="lg:col-span-2 space-y-8">
                <Card variant="default">
                    <CardBody className="p-8">
                        <h2 className="text-2xl font-bold mb-6 text-primary">1. {t('products')}</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            {PRODUCTS.map(product => (
                                <div
                                    key={product.id}
                                    className={`border rounded-xl p-4 cursor-pointer transition-all ${selectedProduct === product.id ? 'border-accent bg-accent/5 ring-2 ring-accent ring-opacity-50' : 'border-gray-200 hover:border-accent'}`}
                                    onClick={() => setSelectedProduct(product.id)}
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="font-bold text-lg">{product.name}</h3>
                                        {selectedProduct === product.id && <Badge variant="primary">Sélectionné</Badge>}
                                    </div>
                                    <p className="text-gray-600 text-sm mb-2">{product.description}</p>
                                    <p className="text-sm font-medium text-gray-400">Unité: {product.unit}</p>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-end gap-4 p-6 bg-gray-50 rounded-xl">
                            <div className="flex-grow">
                                <label className="block text-sm font-medium text-gray-700 mb-2">{t('quantity')} ({getProduct(selectedProduct)?.unit})</label>
                                <Input
                                    type="number"
                                    min={1}
                                    value={quantity}
                                    onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                                    className="bg-white"
                                />
                            </div>
                            <Button variant="primary" onClick={addToCart} disabled={quantity <= 0}>
                                {t('addToCart')}
                            </Button>
                        </div>
                    </CardBody>
                </Card>
            </div>

            {/* Cart Summary */}
            <div className="lg:col-span-1">
                <Card variant="elevated" className="sticky top-24">
                    <CardBody className="p-6">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            🛒 {t('cart.title')}
                            {cart.length > 0 && <Badge variant="secondary" className="ml-auto">{cart.length}</Badge>}
                        </h2>

                        {cart.length === 0 ? (
                            <p className="text-gray-500 text-center py-8">{t('cart.empty')}</p>
                        ) : (
                            <div className="space-y-4">
                                {cart.map((item, index) => {
                                    const product = getProduct(item.productId);
                                    return (
                                        <div key={index} className="flex justify-between items-center border-b pb-4 last:border-0">
                                            <div>
                                                <p className="font-bold">{product?.name}</p>
                                                <p className="text-sm text-gray-500">{item.quantity} {product?.unit}</p>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(index)}
                                                className="text-red-400 hover:text-red-600 p-2"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    );
                                })}

                                <div className="pt-6 border-t mt-4">
                                    <Button fullWidth variant="primary" onClick={handleRequestQuote}>
                                        {t('cart.requestQuote')}
                                    </Button>
                                </div>
                            </div>
                        )}
                    </CardBody>
                </Card>
            </div>
        </div>
    );
}
