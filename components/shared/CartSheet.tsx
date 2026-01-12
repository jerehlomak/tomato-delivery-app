"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Trash2, Plus, Minus, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export function CartSheet() {
    const { items, removeFromCart, updateQuantity, cartTotal, itemCount } = useCart();

    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative hover:bg-transparent">
                    <ShoppingBag className="h-6 w-6 text-gray-700 hover:text-primary transition-colors" />
                    {itemCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-secondary text-white text-xs font-bold h-5 w-5 flex items-center justify-center rounded-full animate-in zoom-in">
                            {itemCount}
                        </span>
                    )}
                </Button>
            </SheetTrigger>
            <SheetContent className="flex flex-col w-full sm:max-w-lg p-4">
                <SheetHeader>
                    <SheetTitle className="text-2xl font-bold flex items-center gap-2">
                        <ShoppingCart className="h-6 w-6 text-primary" />
                        Your Cart ({itemCount})
                    </SheetTitle>
                </SheetHeader>

                {items.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center mx-4 space-y-4">
                        <div className="h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center">
                            <ShoppingBag className="h-10 w-10 text-gray-400" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-lg font-bold">Your cart is empty</h3>
                            <p className="text-gray-500 max-w-xs mx-auto">
                                Looks like you haven't added anything to your cart yet.
                            </p>
                        </div>
                    </div>
                ) : (
                    <>
                        <ScrollArea className="flex-1 -mx-6 px-6 my-4">
                            <div className="space-y-6">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="relative h-20 w-20 rounded-lg overflow-hidden bg-gray-50 border border-gray-100 shrink-0">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-contain p-2"
                                            />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h4 className="font-bold text-gray-900 line-clamp-1">{item.name}</h4>
                                                    <p className="text-sm text-gray-500">{item.category}</p>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 text-gray-400 hover:text-red-500 -mt-1 -mr-2"
                                                    onClick={() => removeFromCart(item.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>

                                            <div className="flex items-center justify-between mt-2">
                                                <div className="flex items-center gap-2 border border-gray-200 rounded-full px-2 py-1">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="h-6 w-6 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors text-gray-600"
                                                    >
                                                        <Minus className="h-3 w-3" />
                                                    </button>
                                                    <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="h-6 w-6 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors text-gray-600"
                                                    >
                                                        <Plus className="h-3 w-3" />
                                                    </button>
                                                </div>
                                                <span className="font-bold text-primary">
                                                    ${(item.price * item.quantity).toFixed(2)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>

                        <div className="space-y-4 pt-4 border-t">
                            <div className="flex justify-between items-center text-lg font-bold">
                                <span>Subtotal</span>
                                <span className="text-primary text-2xl">${cartTotal.toFixed(2)}</span>
                            </div>
                            <p className="text-xs text-gray-500 text-center">
                                Shipping and taxes calculated at checkout.
                            </p>
                            <Button asChild size="lg" className="w-full rounded-full text-lg py-6 bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all">
                                <Link href="/checkout">Proceed to Checkout</Link>
                            </Button>
                        </div>
                    </>
                )}
            </SheetContent>
        </Sheet>
    );
}
