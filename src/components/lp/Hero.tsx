"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative h-screen w-full bg-primary-dark text-white flex flex-col justify-center items-center overflow-hidden">
            {/* Abstract Background Elements */}
            <div className="absolute inset-0 overflow-hidden opacity-20">
                <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-primary-light to-transparent rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 w-full h-full bg-gradient-to-tl from-accent to-transparent rounded-full blur-3xl" />
            </div>

            <div className="container px-4 z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-8"
                >
                    <span className="inline-block py-1 px-3 border border-accent/30 rounded-full text-accent text-sm font-medium tracking-wider mb-6">
                        E-FAST RECRUITMENT
                    </span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
                        学生が主役となり、<br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                            社会に価値を生み出す。
                        </span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-lg md:text-xl text-gray-300 max-w-2xl mb-12"
                >
                    E-FASTは、学生主体で運営される<br />
                    実践型ビジネスコミュニティです。
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                >
                    <a
                        href="#entry"
                        className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-primary-dark font-bold text-lg rounded-full overflow-hidden transition-transform hover:scale-105"
                    >
                        <span className="relative z-10">E-FASTの説明会に参加する</span>
                        <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                        <div className="absolute inset-0 bg-accent opacity-0 group-hover:opacity-10 transition-opacity" />
                    </a>
                    <p className="mt-4 text-sm text-gray-400">（60分・無料）</p>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs text-gray-500 tracking-widest uppercase">Scroll</span>
                <div className="w-[1px] h-12 bg-gray-700 overflow-hidden">
                    <div className="w-full h-1/2 bg-accent animate-scrolldown" />
                </div>
            </motion.div>
        </section>
    );
}
