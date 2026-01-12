"use client";

import * as React from "react";
import { User, Quote } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
    {
        id: 1,
        name: "Client Name",
        profession: "Profession",
        text: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
        id: 2,
        name: "Client Name",
        profession: "Profession",
        text: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
        id: 3,
        name: "Client Name",
        profession: "Profession",
        text: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
];

export function TestimonialSection() {
    const plugin = React.useRef(
        Autoplay({ delay: 6000, stopOnInteraction: true })
    );

    return (
        <section className="py-20 bg-muted/30">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 relative inline-block">
                    Our Customers Review
                </h2>
                <div className="max-w-3xl mx-auto mt-12">
                    <Carousel
                        plugins={[plugin.current]}
                        className="w-full"
                        opts={{
                            loop: true,
                            align: "center",
                        }}
                    >
                        <CarouselContent>
                            {testimonials.map((item) => (
                                <CarouselItem key={item.id}>
                                    <div className="flex flex-col items-center p-6">
                                        <div className="w-24 h-24 rounded-full bg-gray-200 mb-6 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
                                            <User className="w-12 h-12 text-gray-400" />
                                        </div>
                                        <div className="relative mb-6">
                                            <Quote className="h-8 w-8 text-primary/20 absolute -top-4 -left-4" />
                                            <p className="text-gray-600 text-lg italic leading-relaxed px-8">
                                                "{item.text}"
                                            </p>
                                        </div>
                                        <h4 className="text-xl font-bold text-gray-900">{item.name}</h4>
                                        <p className="text-primary">{item.profession}</p>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <div className="hidden md:block">
                            <CarouselPrevious className="-left-12" />
                            <CarouselNext className="-right-12" />
                        </div>
                    </Carousel>
                </div>
            </div>
        </section>
    );
}
