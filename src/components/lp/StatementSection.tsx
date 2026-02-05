"use client";

import { motion } from "framer-motion";

export default function StatementSection() {
    return (
        <section className="py-32 md:py-48 lg:py-60 bg-white relative overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/3 rounded-full blur-[120px] pointer-events-none" />

            <div className="container-narrow text-center relative z-10">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ staggerChildren: 0.2 }}
                    className="flex flex-col items-center"
                >
                    {/* H2 */}
                    <motion.h2
                        variants={{
                            hidden: { opacity: 0, scale: 0.95 },
                            visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: "easeOut" } }
                        }}
                        className="text-sm md:text-base tracking-[0.2em] text-primary font-bold uppercase mb-16 md:mb-24"
                    >
                        この場所で起きていること
                    </motion.h2>

                    {/* Body Text Group 1 */}
                    <div className="mb-16 md:mb-24">
                        <motion.p
                            variants={{
                                hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
                                visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1 } }
                            }}
                            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-snug tracking-tight mb-4 md:mb-6"
                        >
                            考えたことを、形にする。
                        </motion.p>
                        <motion.p
                            variants={{
                                hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
                                visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1 } }
                            }}
                            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-snug tracking-tight"
                        >
                            判断したことが、<br className="md:hidden" />結果として返ってくる。
                        </motion.p>
                    </div>

                    {/* Body Text Group 2 */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 40 },
                            visible: { opacity: 1, y: 0, transition: { duration: 1.2, delay: 0.4 } }
                        }}
                    >
                        <p className="text-xl md:text-2xl text-gray-500 leading-relaxed font-medium">
                            その繰り返しを、<br className="md:hidden" />学生のうちから経験する。
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
