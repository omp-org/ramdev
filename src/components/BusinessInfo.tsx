"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail, Instagram, Facebook } from "lucide-react";

export default function BusinessInfo() {
    return (
        <footer className="bg-earthy-950 text-white py-24 px-4 border-t border-white/5">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-16">

                {/* Contact/Info */}
                <div className="space-y-8">
                    <div>
                        <h3 className="text-2xl font-black text-copper-400 mb-6 uppercase tracking-wider">RAMDEV</h3>
                        <p className="text-earthy-300 leading-relaxed mb-8">
                            Authentic Rajasthani and North Indian cuisine served with love in the heart of Pune. Join us for a royal dining experience.
                        </p>
                        <div className="flex gap-4">
                            <motion.a whileHover={{ scale: 1.1 }} className="p-2 bg-white/5 rounded-lg hover:bg-copper-500/20 transition-colors">
                                <Instagram className="w-5 h-5 text-earthy-100" />
                            </motion.a>
                            <motion.a whileHover={{ scale: 1.1 }} className="p-2 bg-white/5 rounded-lg hover:bg-copper-500/20 transition-colors">
                                <Facebook className="w-5 h-5 text-earthy-100" />
                            </motion.a>
                            <motion.a whileHover={{ scale: 1.1 }} className="p-2 bg-white/5 rounded-lg hover:bg-copper-500/20 transition-colors">
                                <Mail className="w-5 h-5 text-earthy-100" />
                            </motion.a>
                        </div>
                    </div>
                </div>

                {/* Location & Timings */}
                <div className="space-y-8">
                    <h4 className="text-lg font-bold text-saffron-500 uppercase tracking-widest">Visit Us</h4>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-copper-500/10 rounded-lg shrink-0">
                                <MapPin className="w-5 h-5 text-copper-400" />
                            </div>
                            <p className="text-earthy-200">
                                Near Sahara Hotel, Viman Nagar Chowk, Pune Nagar Rd, Pune, Maharashtra 411014
                            </p>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-copper-500/10 rounded-lg shrink-0">
                                <Clock className="w-5 h-5 text-copper-400" />
                            </div>
                            <div>
                                <p className="font-bold text-white">Daily</p>
                                <p className="text-earthy-300">9:00 AM – 11:30 PM</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="space-y-8">
                    <h4 className="text-lg font-bold text-saffron-500 uppercase tracking-widest">Get in Touch</h4>
                    <div className="space-y-4">
                        <motion.a
                            href="tel:+911234567890"
                            whileHover={{ x: 5 }}
                            className="flex items-center gap-4 group p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-copper-500/10 transition-colors"
                        >
                            <Phone className="w-6 h-6 text-copper-500" />
                            <div>
                                <p className="text-xs uppercase text-earthy-400 font-bold">Call Now</p>
                                <p className="text-xl font-bold">+91 1234567890</p>
                            </div>
                        </motion.a>

                        <motion.a
                            href="https://wa.me/1234567890"
                            whileHover={{ x: 5 }}
                            className="flex items-center gap-4 group p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-green-500/10 transition-colors"
                        >
                            <div className="w-6 h-6 text-green-500">
                                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                            </div>
                            <div>
                                <p className="text-xs uppercase text-earthy-400 font-bold">WhatsApp</p>
                                <p className="text-xl font-bold">Message Us</p>
                            </div>
                        </motion.a>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto mt-24 pt-8 border-t border-white/5 text-center text-earthy-500 text-sm">
                <p>&copy; 2026 Ramdev Restaurant. All rights reserved.</p>
                <p className="mt-2 font-light">Crafted for a Royal Taste.</p>
            </div>
        </footer>
    );
}
