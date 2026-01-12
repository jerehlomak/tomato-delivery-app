"use client";

import React from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { BLOGS } from "@/lib/blogs";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import { User, Calendar, Clock, Tag, Share2, Facebook, Twitter, Linkedin, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import ReactMarkdown from "react-markdown";

export default function BlogDetailPage() {
    const params = useParams();
    const id = params.id as string;

    const blog = BLOGS.find((b) => b.id === id);

    if (!blog) {
        return notFound();
    }

    // Get related blogs (same category, excluding current)
    const relatedBlogs = BLOGS.filter(
        (b) => b.category === blog.category && b.id !== blog.id
    ).slice(0, 2);

    return (
        <main>
            {/* <PageHeader
                title={blog.title}
                items={[{ label: "Blog", href: "/blog" }, { label: blog.title }]}
            /> */}

            <article className="py-8">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        {/* Back Button */}
                        <Link href="/blog">
                            <Button variant="ghost" className="mb-8 -ml-4 hover:text-primary gap-2">
                                <ArrowLeft className="h-4 w-4" />
                                Back to Blog
                            </Button>
                        </Link>

                        {/* Blog Header */}
                        <div className="mb-8">
                            <div className="flex flex-wrap items-center gap-4 mb-6">
                                <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-primary/10 text-primary">
                                    {blog.category}
                                </span>
                                <div className="flex items-center gap-2 text-gray-500">
                                    <Clock className="h-4 w-4" />
                                    <span className="text-sm">{blog.readTime}</span>
                                </div>
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                                {blog.title}
                            </h1>

                            {/* Meta Information */}
                            <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
                                <div className="flex items-center gap-2">
                                    <User className="h-5 w-5 text-primary" />
                                    <span className="font-medium">{blog.author}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-5 w-5 text-primary" />
                                    <span>{blog.date}</span>
                                </div>
                            </div>

                            {/* Social Share */}
                            <div className="flex items-center gap-4 pb-8 border-b">
                                <span className="text-gray-600 font-medium">Share:</span>
                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="rounded-full hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200"
                                    >
                                        <Facebook className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="rounded-full hover:bg-sky-50 hover:text-sky-600 hover:border-sky-200"
                                    >
                                        <Twitter className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="rounded-full hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200"
                                    >
                                        <Linkedin className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="rounded-full hover:bg-primary/10 hover:text-primary hover:border-primary/20"
                                    >
                                        <Share2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Featured Image */}
                        <div className="relative h-[400px] md:h-[600px] w-full rounded-2xl overflow-hidden mb-12 shadow-xl">
                            <Image
                                src={blog.image}
                                alt={blog.title}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>

                        {/* Blog Content */}
                        <div className="prose prose-lg max-w-none mb-12">
                            <ReactMarkdown
                                components={{
                                    h1: ({ node, ...props }) => (
                                        <h1 className="text-4xl font-bold text-gray-900 mt-12 mb-6" {...props} />
                                    ),
                                    h2: ({ node, ...props }) => (
                                        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4" {...props} />
                                    ),
                                    h3: ({ node, ...props }) => (
                                        <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-3" {...props} />
                                    ),
                                    p: ({ node, ...props }) => (
                                        <p className="text-gray-700 text-lg leading-relaxed mb-6" {...props} />
                                    ),
                                    ul: ({ node, ...props }) => (
                                        <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700" {...props} />
                                    ),
                                    ol: ({ node, ...props }) => (
                                        <ol className="list-decimal list-inside space-y-2 mb-6 text-gray-700" {...props} />
                                    ),
                                    li: ({ node, ...props }) => (
                                        <li className="text-lg leading-relaxed ml-4" {...props} />
                                    ),
                                    strong: ({ node, ...props }) => (
                                        <strong className="font-bold text-gray-900" {...props} />
                                    ),
                                }}
                            >
                                {blog.content}
                            </ReactMarkdown>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap items-center gap-3 mb-12 pb-12 border-b">
                            <Tag className="h-5 w-5 text-primary" />
                            <span className="text-gray-600 font-medium">Tags:</span>
                            {blog.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-4 py-1.5 bg-gray-100 hover:bg-primary/10 hover:text-primary rounded-full text-sm font-medium text-gray-700 transition-colors cursor-pointer"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        {/* Related Posts */}
                        {relatedBlogs.length > 0 && (
                            <div>
                                <h2 className="text-3xl font-bold mb-8">Related Articles</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {relatedBlogs.map((relatedBlog) => (
                                        <Link
                                            key={relatedBlog.id}
                                            href={`/blog/${relatedBlog.id}`}
                                            className="group"
                                        >
                                            <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100">
                                                <div className="relative h-48 bg-gray-100 overflow-hidden">
                                                    <Image
                                                        src={relatedBlog.image}
                                                        alt={relatedBlog.title}
                                                        fill
                                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                                    />
                                                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </div>
                                                <div className="p-6">
                                                    <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                                                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">
                                                            {relatedBlog.category}
                                                        </span>
                                                        <div className="flex items-center gap-1">
                                                            <Calendar className="h-3 w-3" />
                                                            {relatedBlog.date}
                                                        </div>
                                                    </div>
                                                    <h3 className="text-xl font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                                                        {relatedBlog.title}
                                                    </h3>
                                                    <p className="text-gray-600 line-clamp-2 text-sm">
                                                        {relatedBlog.excerpt}
                                                    </p>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </article>
        </main>
    );
}
