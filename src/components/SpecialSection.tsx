"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const items = [
    "Roasted Rajasthani Baati",
    "Dal Tadka",
    "Papad",
    "Churma Laddu",
    "Masala Chaas",
    "Garlic Chutney",
    "Onion",
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.5,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
};

export default function SpecialSection() {
    return (
        <section id="special" className="py-24 px-4 bg-earthy-950 overflow-hidden">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                {/* Visual Plate Side */}
                <div className="relative order-2 md:order-1">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
                        whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative z-10"
                    >
                        <div className="relative aspect-square w-full max-w-[500px] mx-auto overflow-hidden rounded-full border-8 border-copper-700/30 shadow-[0_0_100px_rgba(184,115,51,0.2)]">
                            <Image
                                src="/images/dal-baati.png"
                                alt="Dal Baati Special"
                                fill
                                className="object-cover"
                            />
                            {/* Steam Effect Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                        </div>

                        {/* Animated Steam Elements */}
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                className="absolute top-1/4 left-1/2 -translate-x-1/2 w-32 h-32 bg-white/20 blur-3xl rounded-full"
                                animate={{
                                    y: [0, -100],
                                    x: [0, (i % 2 === 0 ? 50 : -50)],
                                    opacity: [0, 0.5, 0],
                                    scale: [0.5, 1.5],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    delay: i * 1.5,
                                    ease: "easeInOut",
                                }}
                            />
                        ))}
                    </motion.div>

                    {/* Copper Glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-copper-500/10 blur-[120px] rounded-full -z-10" />
                </div>

                {/* Text Content Side */}
                <div className="order-1 md:order-2 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                            🥘 <span className="text-copper-400 font-serif italic">The Royal</span> <br />
                            Dal Baati Special
                        </h2>
                        <div className="h-1 w-24 bg-saffron-500 rounded-full mb-6" />
                        <p className="text-earthy-200 text-lg leading-relaxed">
                            Our signature thali brings you the heart of Rajasthan on a platter. Each item is prepared with traditional spices and dollops of pure ghee.
                        </p>
                    </motion.div>

                    <motion.ul
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 gap-3"
                    >
                        {items.map((item) => (
                            <motion.li
                                key={item}
                                variants={itemVariants}
                                className="flex items-center gap-3 text-earthy-100"
                            >
                                <div className="w-2 h-2 rounded-full bg-saffron-500 shadow-[0_0_8px_rgba(244,196,48,0.5)]" />
                                <span className="font-medium">{item}</span>
                            </motion.li>
                        ))}
                    </motion.ul>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 2 }}
                        className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm mt-8"
                    >
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-xs uppercase tracking-widest text-earthy-400 font-bold mb-1">Price</p>
                                <p className="text-3xl font-black text-saffron-400">₹249</p>
                            </div>
                            <motion.a
                                href="https://wa.me/1234567890"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 py-3 bg-copper-500 text-white rounded-xl font-bold transition-all hover:bg-copper-600 block text-center"
                            >
                                Order Now
                            </motion.a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
