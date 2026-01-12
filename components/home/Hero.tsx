"use client";

import * as React from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

const heroSlides = [
    {
        id: 1,
        title: "Organic Food Is Good For Food",
        subtitle: "Organic Food",
        description: "Natural organic food is good for environment. Natural organic food is good for your health and environment.",
        image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=2000&q=80",
        bg: "bg-[#FFF5E1]",
    },
    {
        id: 2,
        title: "Fresh & Natural Farm Food",
        subtitle: "Natural Choice",
        description: "We supply high quality organic fresh products. Natural organic food is good for your health and environment.",
        image: "https://plus.unsplash.com/premium_photo-1661811820259-2575b82101bf?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bg: "bg-[#E0F7FA]",
    },
];

export function Hero() {
    const plugin = React.useRef(
        Autoplay({ delay: 5000, stopOnInteraction: true })
    );

    return (
        <section className="relative w-full overflow-hidden">
            <Carousel
                plugins={[plugin.current]}
                className="w-full"
                opts={{
                    loop: true,
                }}
            >
                <CarouselContent>
                    {heroSlides.map((slide) => (
                        <CarouselItem key={slide.id} className="relative w-full h-[600px] md:h-[600px]">
                            {/* Background Image Layer */}
                            <div className="absolute inset-0 z-0">
                                <Image
                                    src={slide.image}
                                    alt={slide.title}
                                    fill
                                    className="object-cover"
                                    priority={slide.id === 1}
                                />
                                {/* Dark overlay for text readability */}
                                <div className="absolute inset-0 bg-black/40" />
                            </div>

                            {/* Text Content Layer */}
                            <div className="relative z-10 w-full h-full flex items-center justify-center">
                                <div className="container mx-auto px-4 text-center">
                                    {/* <motion.span
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.8, delay: 0.2 }}
                                        className="inline-block px-4 py-1.5 mb-6 text-xl font-bold text-white bg-primary rounded-full shadow-md"
                                    >
                                        {slide.subtitle}
                                    </motion.span> */}
                                    <motion.h1
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.8, delay: 0.4 }}
                                        className="text-3xl md:text-5xl lg:text-7xl max-w-3xl mx-auto font-bold text-white mb-4 leading-tighter drop-shadow-xl font-display"
                                    >
                                        {slide.title}
                                    </motion.h1>

                                    <motion.p
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.8, delay: 0.5 }}
                                        className="text-lg md:text-xl text-gray-100 mb-10 max-w-xl mx-auto drop-shadow-md font-light"
                                    >
                                        {slide.description}
                                    </motion.p>

                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.8, delay: 0.6 }}
                                        className="flex flex-row gap-4 justify-center"
                                    >
                                        <Button size="sm" className="rounded-full px-10 py-7 text-xl bg-primary hover:bg-primary/90 text-white border-0 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                                            View Products
                                        </Button>
                                        {/* <Button size="sm" className="rounded-lg px-10 py-7 text-xl bg-secondary hover:bg-secondary/90 text-white border-0 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                                            Our Services
                                        </Button> */}
                                    </motion.div>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
            </Carousel>
        </section>
    );
}
