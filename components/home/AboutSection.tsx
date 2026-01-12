"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export function AboutSection() {
    return (
        <section className="py-20 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative h-[500px] w-full overflow-hidden shadow-xl">
                            <Image
                                src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop"
                                alt="Organic Vegetables"
                                fill
                                className="object-cover"
                            />
                        </div>
                        {/* Decorative Elements */}
                        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg animate-bounce">
                            15+ <br /> Years
                        </div>
                    </motion.div>

                    {/* Text Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                            Best Organic Fruits And Vegetables
                        </h2>
                        <p className="text-gray-500 mb-6 leading-relaxed">
                            Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.
                        </p>

                        <div className="space-y-4 mb-8">
                            {[
                                "Biological safe",
                                "Natural process",
                                "Biodiverse ecosystems",
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                                        <Check className="h-4 w-4" />
                                    </div>
                                    <span className="font-medium text-gray-700">{item}</span>
                                </div>
                            ))}
                        </div>

                        <Button size="lg" className="rounded-full px-8">
                            Shop Now
                        </Button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
