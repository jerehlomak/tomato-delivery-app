"use client";

import Image from "next/image";
import Link from "next/link";
import { User, Calendar, MessageSquare, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BLOGS } from "@/lib/blogs";

export function BlogSection() {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Latest Blog</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Read our latest blog posts about organic food, healthy living, and gardening tips.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {BLOGS.map((post) => (
                        <div key={post.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group">
                            <Link href={`/blog/${post.id}`}>
                                <div className="relative h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                            </Link>
                            <div className="p-6">
                                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                                    <div className="flex items-center gap-1">
                                        <User className="h-4 w-4 text-primary" />
                                        {post.author}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Calendar className="h-4 w-4 text-primary" />
                                        {post.date}
                                    </div>
                                </div>
                                <Link href={`/blog/${post.id}`}>
                                    <h3 className="text-xl font-bold mb-4 line-clamp-2 hover:text-primary transition-colors cursor-pointer">
                                        {post.title}
                                    </h3>
                                </Link>
                                <p className="text-gray-600 mb-4 line-clamp-2">
                                    {post.excerpt}
                                </p>
                                <Link href={`/blog/${post.id}`}>
                                    <Button variant="link" className="p-0 h-auto text-primary font-bold hover:no-underline gap-2">
                                        Read More <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
