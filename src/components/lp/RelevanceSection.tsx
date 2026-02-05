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
            <div className="container-narrow relative">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-10%" }}
                    className="relative z-10"
                >
                    <motion.h2
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
                        }}
                        className="text-center text-xl md:text-2xl font-bold text-gray-400 mb-16 md:mb-24 tracking-wider"
                    >
                        もし、こんな感覚があるなら
                    </motion.h2>

                    <div className="flex flex-col gap-6 md:gap-10 items-center md:items-start pl-0 md:pl-12">
                        {bullets.map((item, index) => (
                            <motion.div
                                key={index}
                                variants={{
                                    hidden: { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
                                    visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 50, damping: 20 } }
                                }}
                                className={`
                                    relative p-6 md:p-8 rounded-2xl bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100
                                    ${index % 2 === 0 ? 'md:self-start' : 'md:self-end'}
                                    max-w-lg w-full md:w-auto
                                `}
                            >
                                {/* Decorative Quote Mark */}
                                <span className="absolute -top-4 -left-2 text-6xl text-primary/10 font-serif leading-none">
                                    “
                                </span>

                                <p className="text-lg md:text-xl font-bold text-gray-700 relative z-10">
                                    {item}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] pointer-events-none translate-y-1/2 -translate-x-1/2" />
            </div>
        </section>
    );
}
