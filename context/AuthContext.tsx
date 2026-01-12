"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface User {
    id: string;
    name: string;
    email: string;
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const router = useRouter();

    useEffect(() => {
        // Check for stored user
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse user from local storage");
            }
        }
    }, []);

    const login = async (email: string, password: string) => {
        // Mock login
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                const mockUser = {
                    id: "1",
                    name: "John Doe",
                    email,
                };
                setUser(mockUser);
                localStorage.setItem("user", JSON.stringify(mockUser));
                resolve();
            }, 500); // Simulate network delay
        });
    };

    const register = async (name: string, email: string, password: string) => {
        // Mock register
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                const mockUser = {
                    id: "1",
                    name,
                    email,
                };
                setUser(mockUser);
                localStorage.setItem("user", JSON.stringify(mockUser));
                resolve();
            }, 500);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
        router.push("/login");
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                register,
                logout,
                isAuthenticated: !!user,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
