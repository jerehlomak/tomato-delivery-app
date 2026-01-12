"use client";

import { Eye, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import NextImage from "next/image";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    image: string;
    isFresh?: boolean;
    description?: string;
}

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart();

    return (
        <div className="group relative bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300">

            {/* Badge */}
            {product.isFresh && (
                <Badge className="absolute top-4 left-4 z-10 bg-primary hover:bg-primary">Fresh</Badge>
            )}

            {/* Image Container */}
            <div className="relative h-64 overflow-hidden bg-gray-50 flex items-center justify-center p-4">
                <div className="relative w-full h-full">
                    <NextImage
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                </div>

                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Button asChild size="icon" variant="secondary" className="rounded-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                        <Link href={`/products/${product.id}`}>
                            <Eye className="h-5 w-5 text-white" />
                        </Link>
                    </Button>
                    <Button
                        size="icon"
                        className="rounded-full bg-primary hover:bg-primary/90 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100"
                        onClick={() => addToCart(product)}
                    >
                        <ShoppingBag className="h-5 w-5" />
                    </Button>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 text-center">
                <h3 className="text-lg font-bold text-gray-900 mb-2 truncate">{product.name}</h3>
                <div className="flex items-center justify-center gap-2">
                    <span className="text-primary font-bold text-xl">${product.price.toFixed(2)}</span>
                    <span className="text-gray-400 line-through text-sm">$29.00</span>
                </div>
            </div>
        </div>
    );
}
