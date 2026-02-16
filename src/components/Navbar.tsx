"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { PawPrint, User, Menu } from "lucide-react"; // Make sure to install lucide-react
import { useState } from "react";

export default function Navbar() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { href: "/", label: "首页" },
        { href: "/dogs", label: "待领养狗狗" },
        { href: "/about", label: "关于我们" },
    ];

    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
                    <PawPrint className="h-6 w-6 fill-current" />
                    <span>汪汪之家</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex flex-1 items-center justify-center gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-primary",
                                pathname === link.href ? "text-primary" : "text-muted-foreground"
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <Link
                        href="/login"
                        className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
                    >
                        <User className="h-4 w-4" />
                        <span>登录 / 注册</span>
                    </Link>
                    <Link
                        href="/dogs"
                        className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
                    >
                        我要领养
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-muted-foreground hover:text-primary"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <Menu className="h-6 w-6" />
                </button>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <div className="md:hidden border-t p-4 space-y-4 bg-background">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="block text-sm font-medium text-foreground hover:text-primary"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="pt-4 border-t border-border mt-4 flex flex-col gap-2">
                        <Link
                            href="/login"
                            className="flex items-center gap-2 text-sm font-medium text-muted-foreground"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <User className="h-4 w-4" />
                            <span>登录 / 注册</span>
                        </Link>
                        <Link
                            href="/dogs"
                            className="block w-full text-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            我要领养
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
