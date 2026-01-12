"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
    return (
        <main>
            <PageHeader title="Contact Us" items={[{ label: "Contact Us" }]} />

            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">
                            The Contact Form is currently inactive. Get a functional and working contact form with Ajax & PHP in a few minutes. Just copy and paste the files, add a little code and you're done.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div className="bg-gray-50 p-8 rounded-xl">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm border border-gray-100">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-xl font-bold">Address</h3>
                                </div>
                                <p className="text-gray-500 pl-16">123 Street, New York, USA</p>
                            </div>

                            <div className="bg-gray-50 p-8 rounded-xl">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm border border-gray-100">
                                        <Phone className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-xl font-bold">Call Us</h3>
                                </div>
                                <p className="text-gray-500 pl-16">+012 345 6789</p>
                            </div>

                            <div className="bg-gray-50 p-8 rounded-xl">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm border border-gray-100">
                                        <Mail className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-xl font-bold">Email Us</h3>
                                </div>
                                <p className="text-gray-500 pl-16">info@example.com</p>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="bg-gray-50 p-8 rounded-xl">
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input placeholder="Your Name" className="bg-white border-none py-6" />
                                    <Input type="email" placeholder="Your Email" className="bg-white border-none py-6" />
                                </div>
                                <Input placeholder="Subject" className="bg-white border-none py-6" />
                                <Textarea placeholder="Message" className="bg-white border-none min-h-[150px]" />
                                <Button size="lg" className="w-full rounded-full py-6 text-lg">
                                    Send Message
                                </Button>
                            </form>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="mt-20 rounded-xl overflow-hidden h-[400px]">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3001156.4288297426!2d-78.01371936852176!3d42.72876761954724!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4ccc4bf0f123a5a9%3A0xddcfc6c1de189567!2sNew%20York%2C%20USA!5e0!3m2!1sen!2sbd!4v1603794290143!5m2!1sen!2sbd"
                            className="w-full h-full border-0"
                            allowFullScreen={true}
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>
            </section>
        </main>
    );
}
