"use client";

import { motion } from "framer-motion";

const steps = [
    {
        step: "01",
        title: "説明会に申し込む",
        caption: "オンライン開催 / 所要時間：約60分 / 参加費：無料",
    },
    {
        step: "02",
        title: "E-FASTを知る",
        caption: "E-FASTの考え方 / 実際の活動内容 / 質問タイムあり",
    },
    {
        step: "03",
        title: "踏み出す",
        caption: "無理な勧誘無し / その場で決める必要無し",
    },
];

export default function FlowSection() {
    return (
        <section className="py-20 md:py-28 lg:py-36 bg-gray-50">
            <div className="container-narrow">
                {/* ヘッダー */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="heading-lg text-foreground mb-16 md:mb-20 text-center"
                >
                    参加までの流れ
                </motion.h2>

                {/* ステップ */}
                <div className="relative space-y-12 md:space-y-0 md:grid md:grid-cols-3 md:gap-8">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-[2.5rem] left-0 right-0 h-0.5 bg-gray-200 -z-10" />

                    {steps.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            className="flex flex-col items-center text-center bg-white md:bg-transparent p-6 md:p-0 rounded-2xl md:rounded-none shadow-sm md:shadow-none"
                        >
                            {/* Number Circle */}
                            <div className="w-20 h-20 rounded-full bg-white border-4 border-primary/10 flex items-center justify-center text-2xl font-bold text-primary mb-6 shadow-sm z-10 relative">
                                {item.step}
                            </div>

                            {/* コンテンツ */}
                            <h3 className="text-xl font-bold text-foreground mb-3">
                                {item.title}
                            </h3>
                            <p className="text-sm text-gray-500 leading-relaxed font-medium">
                                {item.caption}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
