"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ProductCard, Product } from "@/components/shared/ProductCard";
import { cn } from "@/lib/utils";

import { PRODUCTS as SAMPLE_PRODUCTS, CATEGORIES } from "@/lib/products";

export function ProductSection() {
    const [activeCategory, setActiveCategory] = React.useState("All");

    const filteredProducts = React.useMemo(() => {
        if (activeCategory === "All") return SAMPLE_PRODUCTS;
        return SAMPLE_PRODUCTS.filter(p => p.category === activeCategory);
    }, [activeCategory]);

    return (
        <section className="py-20">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 relative inline-block">
                        Our Organic Products
                        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-primary rounded-full"></span>
                    </h2>
                    <div className="flex flex-wrap justify-center gap-2 mt-8">
                        {CATEGORIES.map((cat) => (
                            <Button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                variant={activeCategory === cat ? "default" : "outline"}
                                className={cn(
                                    "rounded-full px-6",
                                    activeCategory === cat ? "bg-primary hover:bg-primary/90" : "border-gray-200 text-gray-600"
                                )}
                            >
                                {cat}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {/* View All */}
                <div className="text-center mt-12">
                    <Button size="lg" className="rounded-full px-8">
                        View All Products
                    </Button>
                </div>
            </div>
        </section>
    );
}
