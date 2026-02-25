"use client";

import { motion } from "framer-motion";

const benefits = [
    {
        title: "教習所割引",
        tag: "最大3万円OFF",
        description:
            "提携教習所で特別割引が適用される。",
    },
    {
        title: "ジム割引",
        tag: "月額50%OFF",
        description:
            "24時間ジムの月額料金が特別価格になる。",
    },
    {
        title: "お部屋探しサポート",
        tag: "仲介手数料0円",
        description: "引っ越し時の仲介手数料が無料になる。",
    },
];

export default function BenefitsSection() {
    return (
        <section className="py-24 md:py-36 lg:py-44 bg-gray-900 relative overflow-hidden">
            {/* 背景装飾 */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] pointer-events-none -translate-y-1/3 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none translate-y-1/3 -translate-x-1/3" />

            <div className="container-wide relative z-10">
                {/* ヘッダー */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 md:mb-20"
                >
                    <span className="text-sm font-bold tracking-[0.2em] text-white/40 uppercase block mb-6">
                        Member Benefits
                    </span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                        メンバー限定の福利厚生
                    </h2>
                </motion.div>

                {/* カード */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: index * 0.12,
                                duration: 0.6,
                            }}
                            className="group relative bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] p-8 md:p-10 rounded-2xl hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-300"
                        >
                            {/* タグ */}
                            <span className="inline-block px-4 py-1.5 bg-white text-gray-900 text-xs font-bold tracking-wide rounded-full mb-8">
                                {benefit.tag}
                            </span>

                            {/* タイトル */}
                            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-4">
                                {benefit.title}
                            </h3>

                            {/* 説明 */}
                            <p className="text-white/60 text-base md:text-lg leading-relaxed font-medium">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
