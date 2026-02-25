"use client";

import { motion } from "framer-motion";

const bullets = [
    "考えたことを、どこかで試してみたい",
    "決められた役割だけでは、少し物足りない",
    "学生のうちに、社会と接点を持ちたい",
    "このまま終わる感じが、少しだけ引っかかる",
];

export default function RelevanceSection() {
    return (
        <section className="py-24 md:py-36 lg:py-48 bg-gray-50 overflow-hidden">
            <div className="max-w-6xl mx-auto px-6 md:px-12 relative">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-10%" }}
                    className="relative z-10"
                >
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
                        }}
                        className="text-center mb-16 md:mb-24"
                    >
                        <span className="text-sm font-bold tracking-[0.2em] text-primary/60 uppercase block mb-4">
                            Matching
                        </span>
                        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-400 tracking-wider">
                            もし、こんな感覚があるなら
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 max-w-4xl mx-auto">
                        {bullets.map((item, index) => (
                            <motion.div
                                key={index}
                                variants={{
                                    hidden: {
                                        opacity: 0,
                                        x: index % 2 === 0 ? -40 : 40,
                                        y: 20
                                    },
                                    visible: {
                                        opacity: 1,
                                        x: 0,
                                        y: 0,
                                        transition: {
                                            type: "spring",
                                            stiffness: 40,
                                            damping: 15,
                                            delay: index * 0.15
                                        }
                                    }
                                }}
                                className="group relative p-10 md:p-12 rounded-3xl bg-white shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-transparent hover:border-primary/10 w-full"
                            >
                                {/* 装飾引用符 */}
                                <span className="absolute top-6 left-6 text-7xl text-primary/5 font-serif leading-none group-hover:text-primary/10 transition-colors">
                                    "
                                </span>

                                <p className="text-lg md:text-xl lg:text-2xl font-bold text-gray-800 relative z-10 leading-relaxed font-bold">
                                    {item}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/4" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/3 rounded-full blur-[100px] pointer-events-none translate-y-1/2 -translate-x-1/4" />
            </div>
        </section>
    );
}

