"use client";

import { motion } from "framer-motion";
import NextImage from "next/image";

export default function StatementSection() {
    return (
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden py-24 md:py-36">
            {/* 背景画像 */}
            <div className="absolute inset-0 z-0">
                <NextImage
                    src="/images/gallery-02.jpg"
                    alt="Background"
                    fill
                    className="object-cover"
                />
            </div>

            {/* 白オーバーレイ (エモーショナルな演出) */}
            <div className="absolute inset-0 bg-white/70 backdrop-blur-md z-10" />

            <div className="container-narrow relative z-20 text-center">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-10%" }}
                >
                    {/* ラベル */}
                    <motion.h2
                        variants={{
                            hidden: { opacity: 0, scale: 0.95 },
                            visible: {
                                opacity: 1,
                                scale: 1,
                                transition: { duration: 1, ease: "easeOut" },
                            },
                        }}
                        className="text-sm font-bold tracking-[0.2em] text-primary uppercase mb-16 md:mb-24"
                    >
                        この場所で起きていること
                    </motion.h2>

                    {/* メインコピー（大） */}
                    <div className="mb-12 md:mb-20 space-y-4 md:space-y-6">
                        <motion.p
                            variants={{
                                hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
                                visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1 } },
                            }}
                            className="text-3xl md:text-5xl lg:text-6xl font-black text-foreground leading-tight tracking-tight"
                        >
                            考えたことを、形にする。
                        </motion.p>
                        <motion.p
                            variants={{
                                hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
                                visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, delay: 0.2 } },
                            }}
                            className="text-3xl md:text-5xl lg:text-6xl font-black text-foreground leading-tight tracking-tight"
                        >
                            判断したことが、結果として返ってくる。
                        </motion.p>
                    </div>

                    {/* サブコピー（小さめ） */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 40 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: { duration: 1.2, delay: 0.6 },
                            },
                        }}
                    >
                        <p className="text-xl md:text-2xl lg:text-3xl text-gray-500 leading-relaxed font-bold">
                            その繰り返しを、学生のうちから経験する。
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
