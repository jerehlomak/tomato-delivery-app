"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, User as UserIcon, LogOut } from "lucide-react";

export default function ProfilePage() {
    const { user, logout, isAuthenticated } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // Protect route
        if (!isAuthenticated) {
            router.push("/login");
        }
    }, [isAuthenticated, router]);

    if (!user) return null;

    return (
        <main>
            <PageHeader title="My Profile" items={[{ label: "Profile" }]} />
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-8">
                        {/* Sidebar */}
                        <div className="w-full md:w-1/4">
                            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center">
                                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-3xl font-bold text-primary">{user.name.charAt(0)}</span>
                                </div>
                                <h2 className="text-xl font-bold mb-1">{user.name}</h2>
                                <p className="text-gray-500 text-sm mb-6">{user.email}</p>
                                <Button
                                    variant="outline"
                                    className="w-full flex items-center gap-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200"
                                    onClick={logout}
                                >
                                    <LogOut className="w-4 h-4" />
                                    Logout
                                </Button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="w-full md:w-3/4">
                            <Tabs defaultValue="orders" className="w-full">
                                <TabsList className="grid w-full grid-cols-2 mb-8">
                                    <TabsTrigger value="orders">Orders</TabsTrigger>
                                    <TabsTrigger value="settings">Settings</TabsTrigger>
                                </TabsList>
                                <TabsContent value="orders">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Order History</CardTitle>
                                            <CardDescription>View your past orders and their status.</CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-4">
                                                {/* Mock Order 1 */}
                                                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                                            <Package className="w-6 h-6" />
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-gray-900">Order #12345</p>
                                                            <p className="text-sm text-gray-500">Placed on Jan 10, 2026</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="font-bold text-primary">$45.00</p>
                                                        <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full mt-1">
                                                            Delivered
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Mock Order 2 */}
                                                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                                                            <Package className="w-6 h-6" />
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-gray-900">Order #12344</p>
                                                            <p className="text-sm text-gray-500">Placed on Jan 05, 2026</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="font-bold text-primary">$120.50</p>
                                                        <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full mt-1">
                                                            Delivered
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </TabsContent>
                                <TabsContent value="settings">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Account Settings</CardTitle>
                                            <CardDescription>Update your personal information.</CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-center py-8 text-gray-500">
                                                <UserIcon className="w-12 h-12 mx-auto mb-4 opacity-20" />
                                                <p>Profile settings form would go here.</p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </TabsContent>
                            </Tabs>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
