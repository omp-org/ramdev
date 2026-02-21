"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Particles({ count }: { count: number }) {
    const [mounted, setMounted] = useState(false);
    const [particles, setParticles] = useState<any[]>([]);

    useEffect(() => {
        setMounted(true);
        setParticles(
            [...Array(count)].map((_, i) => ({
                id: i,
                x: Math.random() * 100 + "%",
                y: Math.random() * 100 + "%",
                duration: 5 + Math.random() * 10,
                delay: Math.random() * 5,
            }))
        );
    }, [count]);

    if (!mounted) return null;

    return (
        <>
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute w-1 h-1 bg-saffron-400 rounded-full blur-[1px] -z-10"
                    initial={{ x: p.x, y: p.y, opacity: 0 }}
                    animate={{ y: [null, "-20%"], opacity: [0, 1, 0] }}
                    transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "linear" }}
                />
            ))}
        </>
    );
}

export default function Hero() {
    return (
        <section id="home" className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
            {/* Background Decor */}
            <div className="absolute inset-0 -z-10 bg-earthy-950" />
            <div
                className="absolute inset-0 -z-10 opacity-50"
                style={{
                    backgroundImage: 'url("/images/hero-bg-texture.png")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    mixBlendMode: 'soft-light'
                } as any}
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-earthy-950/50 to-earthy-950" />

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.15, scale: 1.2 }}
                transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] -z-10"
                style={{
                    background: "radial-gradient(circle at center, var(--color-copper-500) 0%, transparent 70%)",
                }}
            />

            {/* Floating Particles */}
            <Particles count={6} />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <span className="inline-block px-4 py-1 rounded-full border border-saffron-500/30 text-saffron-400 text-sm font-semibold mb-6 tracking-widest uppercase bg-saffron-500/5 backdrop-blur-sm">
                    A Culinary Heritage
                </span>
                <h1 className="text-6xl md:text-8xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-copper-200 via-saffron-400 to-copper-500 tracking-tighter leading-none">
                    RAMDEV <br className="md:hidden" /> RESTAURANT
                </h1>
                <p className="text-earthy-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
                    Experience the authentic flavors of Rajasthan in a royal copper setting. Traditional recipes passed down through generations.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="#menu"
                        className="px-8 py-4 bg-copper-500 text-white rounded-xl font-bold text-lg shadow-xl shadow-copper-900/40"
                    >
                        Explore Menu
                    </motion.a>
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="#special"
                        className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white rounded-xl font-bold text-lg"
                    >
                        Dal Baati Special
                    </motion.a>
                </div>
            </motion.div>

            {/* Floating Elements for visual flavor */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 left-10 w-24 h-24 blur-3xl bg-saffron-500/20 -z-10"
            />
            <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-40 right-10 w-32 h-32 blur-3xl bg-copper-500/20 -z-10"
            />
        </section>
    );
}
