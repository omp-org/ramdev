"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] bg-earthy-950 flex flex-col items-center justify-center"
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl font-black text-copper-500 tracking-[0.2em]"
                    >
                        RAMDEV
                    </motion.div>
                    <motion.div
                        className="w-48 h-1 bg-white/10 mt-4 overflow-hidden rounded-full"
                    >
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: "100%" }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            className="w-full h-full bg-saffron-500 shadow-[0_0_10px_#f4c430]"
                        />
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-earthy-400 text-xs mt-4 uppercase tracking-widest font-bold"
                    >
                        Preparing Royal Flavors...
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
