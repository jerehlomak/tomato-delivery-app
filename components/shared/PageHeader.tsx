"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
    title: string;
    items?: { label: string; href?: string }[];
    backgroundImage?: string;
}

export function PageHeader({ title, items = [], backgroundImage }: PageHeaderProps) {
    return (
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16 md:py-24 relative overflow-hidden">
            {/* Background Image if provided */}
            {backgroundImage && (
                <div className="absolute inset-0 z-0">
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-20"
                        style={{ backgroundImage: `url(${backgroundImage})` }}
                    />
                    <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]" />
                </div>
            )}

            {/* Background pattern or decoration can go here */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="container mx-auto px-4 relative z-10 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6">{title}</h1>
                <nav className="flex items-center justify-center gap-2 text-gray-600">
                    <Link href="/" className="hover:text-primary transition-colors font-medium">Home</Link>
                    {items.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <ChevronRight className="h-4 w-4 text-primary" />
                            {item.href ? (
                                <Link href={item.href} className="hover:text-primary transition-colors font-medium">
                                    {item.label}
                                </Link>
                            ) : (
                                <span className="text-primary font-medium">{item.label}</span>
                            )}
                        </div>
                    ))}
                </nav>
            </div>
        </div>
    );
}
