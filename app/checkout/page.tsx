"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/context/CartContext";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
    const { items, cartTotal, clearCart } = useCart();
    const [isClient, setIsClient] = useState(false);
    const router = useRouter();

    useEffect(() => {
        setIsClient(true);
    }, []);

    const handlePlaceOrder = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send data to a backend
        alert("Order placed successfully! (This is a demo)");
        clearCart();
        router.push("/");
    };

    if (!isClient) {
        return <div className="min-h-screen pt-32 pb-20 text-center">Loading...</div>; // Prevent hydration mismatch
    }

    if (items.length === 0) {
        return (
            <main>
                <PageHeader title="Checkout" items={[{ label: "Checkout" }]} />
                <div className="container mx-auto px-4 py-20 text-center">
                    <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
                    <Button asChild>
                        <Link href="/products">Go Shopping</Link>
                    </Button>
                </div>
            </main>
        );
    }

    return (
        <main>
            <PageHeader title="Checkout" items={[{ label: "Checkout" }]} />
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Billing Details */}
                        <div>
                            <h2 className="text-2xl font-bold mb-8">Billing Details</h2>
                            <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                                        <Input id="firstName" required className="py-6" placeholder="John" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                                        <Input id="lastName" required className="py-6" placeholder="Doe" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="company" className="text-sm font-medium">Company Name (Optional)</label>
                                    <Input id="company" className="py-6" placeholder="Company" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="address" className="text-sm font-medium">Address</label>
                                    <Input id="address" required className="py-6" placeholder="123 Street Name" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="city" className="text-sm font-medium">City</label>
                                        <Input id="city" required className="py-6" placeholder="New York" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="zip" className="text-sm font-medium">Postcode / Zip</label>
                                        <Input id="zip" required className="py-6" placeholder="10001" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                                        <Input id="email" type="email" required className="py-6" placeholder="john@example.com" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="phone" className="text-sm font-medium">Phone</label>
                                        <Input id="phone" type="tel" required className="py-6" placeholder="+1 234 567 8900" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="notes" className="text-sm font-medium">Order Notes (Optional)</label>
                                    <Textarea id="notes" className="min-h-[120px]" placeholder="Notes about your order, e.g. special notes for delivery." />
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div>
                            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
                                <h2 className="text-2xl font-bold mb-8">Your Order</h2>
                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between font-bold text-gray-900 pb-2 border-b">
                                        <span>Product</span>
                                        <span>Total</span>
                                    </div>
                                    {items.map((item) => (
                                        <div key={item.id} className="flex justify-between text-gray-600 text-sm">
                                            <span>{item.name} × {item.quantity}</span>
                                            <span>${(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                    ))}
                                    <Separator className="my-4" />
                                    <div className="flex justify-between font-bold text-gray-900 text-lg">
                                        <span>Subtotal</span>
                                        <span>${cartTotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-gray-900 text-lg">
                                        <span>Total</span>
                                        <span className="text-primary text-xl">${cartTotal.toFixed(2)}</span>
                                    </div>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center space-x-2">
                                        <input type="radio" id="cod" name="payment" defaultChecked className="text-primary focus:ring-primary" />
                                        <label htmlFor="cod" className="text-sm font-medium">Cash On Delivery</label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <input type="radio" id="paypal" name="payment" className="text-primary focus:ring-primary" />
                                        <label htmlFor="paypal" className="text-sm font-medium">Paypal</label>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-2">
                                        Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our privacy policy.
                                    </p>
                                </div>

                                <Button type="submit" size="lg" className="w-full rounded-full py-6 text-lg font-bold bg-primary hover:bg-primary/90 text-white shadow-md">
                                    Place Order
                                </Button>
                            </div>
                        </div>
                    </form>
                </div>
            </section>
        </main>
    );
}
