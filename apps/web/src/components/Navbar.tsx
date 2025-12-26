"use client";
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { ThemeToggle } from './ThemeToggle';
import { Menu, X, LayoutDashboard, PlusCircle, LogOut, History, User, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    const NavLink = ({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) => (
        <Link
            href={href}
            onClick={onClick}
            className="relative text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors group"
        >
            {children}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-purple-600 group-hover:w-full transition-all duration-300"></span>
        </Link>
    );

    return (
        <nav className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${scrolled
                ? 'bg-background/80 backdrop-blur-xl shadow-lg border-border/50'
                : 'bg-background/60 backdrop-blur-md border-border/30'
            }`}>
            <div className="container mx-auto px-4">
                <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-14' : 'h-16'
                    }`}>
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 font-black text-xl tracking-tight group">
                        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg group-hover:shadow-xl group-hover:shadow-primary/50 transition-all group-hover:scale-110">
                            <span className="text-xl">⚡</span>
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-pink-600 via-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                        <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                            ResearcherX
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {user ? (
                            <div className="flex items-center gap-6">
                                <NavLink href="/dashboard">Dashboard</NavLink>
                                <NavLink href="/dashboard/new">New Research</NavLink>
                                <NavLink href="/dashboard/history">History</NavLink>
                                <div className="h-4 w-px bg-border"></div>
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-full">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                        <span className="text-xs font-medium text-muted-foreground truncate max-w-[150px]">
                                            {user.email}
                                        </span>
                                    </div>
                                    <button
                                        onClick={logout}
                                        className="text-sm font-semibold text-destructive hover:text-destructive/80 transition-colors flex items-center gap-1"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        Logout
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link
                                    href="/login"
                                    className="text-sm font-semibold text-foreground hover:text-primary transition-colors"
                                >
                                    Login
                                </Link>
                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold shadow-md hover:shadow-lg hover:shadow-primary/50 transition-all hover:scale-105"
                                >
                                    <Sparkles className="w-4 h-4" />
                                    Get Started
                                </Link>
                            </div>
                        )}
                        <ThemeToggle />
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center gap-4 md:hidden">
                        <ThemeToggle />
                        <button
                            onClick={toggleMenu}
                            className="inline-flex items-center justify-center rounded-xl p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-none transition-all"
                        >
                            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="border-t border-border bg-background/95 backdrop-blur-xl md:hidden animate-in slide-in-from-top-2 duration-300">
                    <div className="space-y-1 px-4 py-4">
                        {user ? (
                            <>
                                <div className="flex items-center gap-2 py-3 px-3 text-sm bg-muted/50 rounded-xl mb-2">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white font-bold text-xs">
                                        {user.displayName?.charAt(0) || user.email?.charAt(0)}
                                    </div>
                                    <span className="text-foreground font-medium truncate">{user.email}</span>
                                </div>
                                <Link
                                    href="/dashboard"
                                    onClick={toggleMenu}
                                    className="flex items-center gap-3 py-3 px-3 text-sm font-semibold rounded-xl hover:bg-muted transition-colors"
                                >
                                    <LayoutDashboard className="w-4 h-4" />
                                    Dashboard
                                </Link>
                                <Link
                                    href="/dashboard/new"
                                    onClick={toggleMenu}
                                    className="flex items-center gap-3 py-3 px-3 text-sm font-semibold rounded-xl hover:bg-muted transition-colors"
                                >
                                    <PlusCircle className="w-4 h-4" />
                                    New Research
                                </Link>
                                <Link
                                    href="/dashboard/history"
                                    onClick={toggleMenu}
                                    className="flex items-center gap-3 py-3 px-3 text-sm font-semibold rounded-xl hover:bg-muted transition-colors"
                                >
                                    <History className="w-4 h-4" />
                                    History
                                </Link>
                                <button
                                    onClick={() => { logout(); toggleMenu(); }}
                                    className="flex items-center gap-3 w-full py-3 px-3 text-left text-sm font-semibold text-destructive hover:bg-destructive/10 rounded-xl transition-colors"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Sign Out
                                </button>
                            </>
                        ) : (
                            <div className="flex flex-col gap-3 pt-2">
                                <Link
                                    href="/login"
                                    onClick={toggleMenu}
                                    className="flex w-full items-center justify-center rounded-xl border-2 border-border bg-background px-4 py-3 text-sm font-bold shadow-sm hover:bg-muted text-foreground transition-all"
                                >
                                    Login
                                </Link>
                                <Link
                                    href="/login"
                                    onClick={toggleMenu}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-3 text-sm font-bold text-white shadow-lg hover:shadow-xl transition-all"
                                >
                                    <Sparkles className="w-4 h-4" />
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
