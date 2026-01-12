import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram, MapPin, Mail, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
    return (
        <footer className="bg-slate-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand & Bio */}
                    <div>
                        <h2 className="text-3xl font-bold text-primary mb-4">Foody</h2>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Fresh and organic food delivery service providing high quality fruits and vegetables directly to your door step or office.
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Facebook, Linkedin, Instagram].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="bg-transparent border border-gray-600 p-2 rounded-full hover:bg-primary hover:border-primary transition-colors text-white"
                                >
                                    <Icon className="h-4 w-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Address */}
                    <div>
                        <h3 className="text-xl font-bold mb-6">Address</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-primary mt-1" />
                                <span>123 Street, New York, USA</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-primary" />
                                <span>+012 345 67890</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-primary" />
                                <span>info@example.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-bold mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            {["About Us", "Contact Us", "Our Services", "Terms & Condition", "Support"].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2">
                                        <span className="text-primary">›</span> {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-xl font-bold mb-6">Newsletter</h3>
                        <p className="text-gray-400 mb-4">
                            Subscribe to our newsletter to get the latest updates and offers.
                        </p>
                        <div className="flex gap-2">
                            <Input
                                placeholder="Your Email"
                                className="bg-white border-none text-black placeholder:text-gray-500 focus-visible:ring-offset-0"
                            />
                            <Button size="icon" className="bg-primary hover:bg-primary/90 shrink-0">
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
                    <p>© {new Date().getFullYear()} <span className="text-primary">Foody</span>, All Right Reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-primary">Home</Link>
                        <Link href="#" className="hover:text-primary">Cookies</Link>
                        <Link href="#" className="hover:text-primary">Help</Link>
                        <Link href="#" className="hover:text-primary">FQAs</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
