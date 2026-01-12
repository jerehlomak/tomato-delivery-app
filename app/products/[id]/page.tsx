"use client";

import React from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { PRODUCTS } from "@/lib/products";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Heart, Star, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "@/components/shared/ProductCard";
import { Separator } from "@/components/ui/separator";

export default function ProductDetailPage() {
    const params = useParams();
    const id = params.id as string;
    const { addToCart } = useCart();
    const [quantity, setQuantity] = React.useState(1);

    const handleIncrement = () => setQuantity(prev => prev + 1);
    const handleDecrement = () => setQuantity(prev => Math.max(1, prev - 1));

    const product = PRODUCTS.find((p) => p.id === id);

    if (!product) {
        return notFound();
    }

    const relatedProducts = PRODUCTS.filter(
        (p) => p.category === product.category && p.id !== product.id
    ).slice(0, 4);

    return (
        <main>
            <PageHeader title="Product Detail" items={[{ label: "Products", href: "/products" }, { label: product.name }]} />

            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                        {/* Product Image */}
                        <div className="relative h-[400px] md:h-[600px] w-full rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 p-8 flex items-center justify-center">
                            <div className="relative w-full h-full">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        </div>

                        {/* Product Details */}
                        <div className="flex flex-col justify-center">
                            <div className="mb-4">
                                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-4 ${product.category === 'Vegetable' ? 'bg-green-100 text-green-700' :
                                    product.category === 'Fruit' ? 'bg-orange-100 text-orange-700' :
                                        'bg-blue-100 text-blue-700'
                                    }`}>
                                    {product.category}
                                </span>
                                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">{product.name}</h1>

                                <div className="flex items-center gap-2 mb-6">
                                    <div className="flex text-yellow-400">
                                        <Star className="w-5 h-5 fill-current" />
                                        <Star className="w-5 h-5 fill-current" />
                                        <Star className="w-5 h-5 fill-current" />
                                        <Star className="w-5 h-5 fill-current" />
                                        <Star className="w-5 h-5 fill-current" />
                                    </div>
                                    <span className="text-gray-500">(5.0 based on 10 reviews)</span>
                                </div>

                                <div className="text-3xl font-bold text-primary mb-6">
                                    ${product.price.toFixed(2)}
                                </div>

                                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                    {product.description}
                                    <br /><br />
                                    Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Sed porttitor lectus nibh. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Proin eget tortor risus.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                                    <div className="flex items-center border border-gray-200 rounded-full px-4 h-14 w-32 justify-between">
                                        <button onClick={handleDecrement} className="text-xl text-gray-500 hover:text-primary">-</button>
                                        <span className="font-bold text-lg">{quantity}</span>
                                        <button onClick={handleIncrement} className="text-xl text-gray-500 hover:text-primary">+</button>
                                    </div>
                                    <Button
                                        size="lg"
                                        className="h-14 px-8 rounded-full text-lg bg-primary hover:bg-primary/90 text-white gap-2 flex-1"
                                        onClick={() => addToCart(product, quantity)}
                                    >
                                        <ShoppingCart className="w-5 h-5" />
                                        Add to Cart
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="h-14 w-14 rounded-full border-gray-200 hover:text-red-500 hover:border-red-200"
                                    >
                                        <Heart className="w-6 h-6" />
                                    </Button>
                                </div>

                                <div className="space-y-2 text-gray-600">
                                    <div className="flex items-center gap-2">
                                        <Check className="w-5 h-5 text-primary" />
                                        <span>Satisfaction 100% Guaranteed</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Check className="w-5 h-5 text-primary" />
                                        <span>Free shipping on orders over $100</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Check className="w-5 h-5 text-primary" />
                                        <span>14 day easy returns</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Related Products */}
                    <div className="mt-24">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold mb-4">Related Products</h2>
                            <Separator className="w-20 mx-auto bg-primary h-1 rounded-full" />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {relatedProducts.map((p) => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
