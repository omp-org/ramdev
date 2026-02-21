"use client";

import { motion } from "framer-motion";
import { Home, UtensilsCrossed, Phone, MessageSquare } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const navItems = [
    { name: "Home", icon: Home, href: "#home" },
    { name: "Menu", icon: UtensilsCrossed, href: "#menu" },
    { name: "Call", icon: Phone, href: "tel:+911234567890" },
    { name: "WhatsApp", icon: MessageSquare, href: "https://wa.me/1234567890" },
];

export default function Navbar() {
    const pathname = usePathname();

    return (
        <>
            {/* Desktop Header */}
            <nav className="fixed top-0 left-0 right-0 z-50 hidden md:flex items-center justify-between px-8 py-4 bg-white/10 backdrop-blur-md border-b border-white/20">
                <div className="text-xl font-bold text-copper-500 tracking-wider">
                    RAMDEV RESTAURANT
                </div>
                <div className="flex gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="text-earthy-100 hover:text-saffron-500 transition-colors font-medium"
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            </nav>

            {/* Mobile Bottom Nav */}
            <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden w-[90%] max-w-md">
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="flex items-center justify-around py-4 bg-earthy-950/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
                >
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="flex flex-col items-center gap-1 group"
                        >
                            <div className="p-2 rounded-full group-hover:bg-copper-500/20 transition-colors">
                                <item.icon className="w-6 h-6 text-earthy-100 group-hover:text-saffron-500 transition-colors" />
                            </div>
                            <span className="text-[10px] uppercase tracking-tighter text-earthy-300 group-hover:text-saffron-500 font-bold">
                                {item.name}
                            </span>
                        </Link>
                    ))}
                </motion.div>
            </nav>
        </>
    );
}
