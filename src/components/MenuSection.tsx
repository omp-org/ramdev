"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuData } from "@/data/menu";
import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

export default function MenuSection() {
    const [activeCategory, setActiveCategory] = useState(menuData[0].category);

    const activeItems = menuData.find((c) => c.category === activeCategory)?.items || [];

    return (
        <section id="menu" className="py-24 px-4 bg-white">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-earthy-950 mb-4">
                        Our Culinary <span className="text-copper-600">Treasures</span>
                    </h2>
                    <p className="text-earthy-600 max-w-xl mx-auto">
                        From sizzling Tawa Paneer to soft Khoba Roti, explore our extensive menu of traditional delights.
                    </p>
                </div>

                {/* Category Tabs */}
                <div className="flex overflow-x-auto pb-4 mb-12 no-scrollbar gap-2 md:justify-center">
                    {menuData.map((cat) => (
                        <button
                            key={cat.category}
                            onClick={() => setActiveCategory(cat.category)}
                            className={cn(
                                "px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 border",
                                activeCategory === cat.category
                                    ? "bg-earthy-950 text-white border-earthy-950 shadow-lg"
                                    : "bg-earthy-50 text-earthy-600 border-earthy-200 hover:border-earthy-400"
                            )}
                        >
                            {cat.category}
                        </button>
                    ))}
                </div>

                {/* Menu Grid */}
                <div className="min-h-[400px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {activeItems.map((item, idx) => (
                                <motion.div
                                    key={`${activeCategory}-${item.name}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                                    className="group relative p-6 rounded-3xl bg-earthy-50 border border-earthy-100 hover:border-copper-300 hover:shadow-xl hover:shadow-copper-100/50 transition-all cursor-pointer"
                                >
                                    {item.isBestSeller && (
                                        <div className="absolute top-4 right-4 flex items-center gap-1 bg-saffron-100 text-saffron-700 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                            <Star className="w-3 h-3 fill-current" />
                                            Best Seller
                                        </div>
                                    )}
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-lg font-bold text-earthy-900 group-hover:text-copper-600 transition-colors">
                                            {item.name}
                                        </h3>
                                        <span className="text-lg font-black text-copper-500 whitespace-nowrap">
                                            ₹{item.price}
                                        </span>
                                    </div>
                                    {item.description && (
                                        <p className="text-earthy-500 text-sm leading-relaxed mb-4">
                                            {item.description}
                                        </p>
                                    )}
                                    <div className="flex items-center gap-1 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                        <span className="text-xs font-bold text-copper-400 uppercase tracking-widest">Add to Order +</span>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
