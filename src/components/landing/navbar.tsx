"use client";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { Button } from "../ui/button";
import { Logo } from "../svgs/logo";
import Link from "next/link";

export const Navbar = () => {
    const { data: session, status } = useSession();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const isLoading = status === "loading";

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <>
            <header className="px-4 py-3 rounded-2xl">
                <nav className="flex items-center w-full justify-between">
                    <Link href="/" className="flex items-center flex-1">
                        <Logo className="size-7" />
                        <p className="text-2xl font-light font-cooper">ecasol</p>
                    </Link>

                    {/* Desktop Navigation - Hidden on mobile */}
                    <div className="hidden md:flex items-center flex-1 justify-center gap-8">
                        <Link href="/" className="text-md font-medium cursor-pointer hover:text-muted-foreground transition-colors">
                            Home
                        </Link>
                        <Link href="/studio" className="text-md font-medium cursor-pointer hover:text-muted-foreground transition-colors">
                            Studio
                        </Link>
                        <Link href="/browse" className="text-md font-medium cursor-pointer hover:text-muted-foreground transition-colors">
                            Browse
                        </Link>
                    </div>

                    {/* Desktop Buttons - Hidden on mobile */}
                    <div className="hidden md:flex items-center flex-1 justify-end gap-2">
                        {isLoading ? (
                            <>
                                <Button variant={"secondary"} className="border" disabled>
                                    Loading...
                                </Button>
                            </>
                        ) : session ? (
                            <>
                                <Button variant={"secondary"} className="border" asChild>
                                    <Link href="/browse">Dashboard</Link>
                                </Button>
                                <Button onClick={() => signOut({ callbackUrl: "/" })}>
                                    Sign Out
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button variant={"secondary"} className="border" asChild>
                                    <Link href="/signin">Login</Link>
                                </Button>
                                <Button asChild>
                                    <Link href="/signin">Get Started</Link>
                                </Button>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button - Only visible on mobile */}
                    <div className="md:hidden">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleMobileMenu}
                            className="h-10 w-10"
                        >
                            <Menu className="h-6 w-6" />
                        </Button>
                    </div>
                </nav>
            </header>

            {/* Mobile Menu Overlay and Popup */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-50 md:hidden">
                    {/* Overlay */}
                    <div
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
                        onClick={closeMobileMenu}
                    />

                    {/* Popup Menu */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md bg-card border border-border rounded-2xl p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                        {/* Close Button */}
                        <button
                            onClick={closeMobileMenu}
                            className="absolute top-4 right-4 p-2 rounded-full hover:bg-accent transition-colors"
                        >
                            <X className="size-5" />
                        </button>

                        {/* Logo and Title */}
                        <Link href="/" className="flex items-center gap-2 mb-6" onClick={closeMobileMenu}>
                            <Logo className="size-8" />
                            <p className="text-2xl font-light font-[family-name:var(--font-cooper)]">Decasol</p>
                        </Link>

                        {/* Navigation Items */}
                        <div className="flex flex-col gap-3 mb-6">
                            <Link
                                href="/"
                                className="text-base bg-accent/50 rounded-xl hover:bg-accent font-medium cursor-pointer text-center py-3 transition-colors"
                                onClick={closeMobileMenu}
                            >
                                Home
                            </Link>
                            <Link
                                href="/studio"
                                className="text-base bg-accent/50 rounded-xl hover:bg-accent font-medium cursor-pointer text-center py-3 transition-colors"
                                onClick={closeMobileMenu}
                            >
                                Studio
                            </Link>
                            <Link
                                href="/browse"
                                className="text-base bg-accent/50 rounded-xl hover:bg-accent font-medium cursor-pointer text-center py-3 transition-colors"
                                onClick={closeMobileMenu}
                            >
                                Browse
                            </Link>
                        </div>

                        {/* Buttons at Bottom */}
                        <div className="flex flex-col gap-3 pt-4 border-t border-border">
                            {isLoading ? (
                                <Button className="h-12 w-full" disabled>
                                    Loading...
                                </Button>
                            ) : session ? (
                                <>
                                    <Button className="h-12 w-full" asChild onClick={closeMobileMenu}>
                                        <Link href="/browse">Dashboard</Link>
                                    </Button>
                                    <Button
                                        variant={"secondary"}
                                        className="border h-12 w-full"
                                        onClick={() => {
                                            closeMobileMenu();
                                            signOut({ callbackUrl: "/" });
                                        }}
                                    >
                                        Sign Out
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button className="h-12 w-full" asChild onClick={closeMobileMenu}>
                                        <Link href="/signin">Get Started</Link>
                                    </Button>
                                    <Button
                                        variant={"secondary"}
                                        className="border h-12 w-full"
                                        asChild
                                        onClick={closeMobileMenu}
                                    >
                                        <Link href="/signin">Login</Link>
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
