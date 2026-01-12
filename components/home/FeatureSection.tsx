"use client";

import { Leaf, Truck, Phone, ShieldCheck } from "lucide-react";

const features = [
    {
        icon: Leaf,
        title: "Natural Process",
        description: "We use natural processes to grow our crops.",
    },
    {
        icon: Leaf, // Using Leaf as placeholder for "Organic"
        title: "Organic Products",
        description: "100% organic products for your health.",
    },
    {
        icon: ShieldCheck,
        title: "Biologically Safe",
        description: "Certified biologically safe food.",
    },
];

export function FeatureSection() {
    return (
        <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12 max-w-xl mx-auto space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 relative inline-block">
                        Our Features
                        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-primary rounded-full"></span>
                    </h2>
                    <p>Tempor ut dolore lorem kasd vero ipsum sit eirmod sit. Ipsum diam justo sed rebum vero dolor duo.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 group text-center border border-gray-100 hover:-translate-y-1">
                            <div className="mb-6 inline-flex p-4 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <feature.icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                            <p className="text-gray-500 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
