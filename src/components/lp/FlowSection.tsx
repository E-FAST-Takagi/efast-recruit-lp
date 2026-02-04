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
                    className="heading-lg text-gray-900 mb-16 md:mb-20"
                >
                    参加までの流れ
                </motion.h2>

                {/* ステップ */}
                <div className="space-y-12 md:space-y-16">
                    {steps.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            className="flex gap-6 md:gap-10"
                        >
                            {/* 大きな番号 */}
                            <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-200 leading-none">
                                {item.step}
                            </div>
                            {/* コンテンツ */}
                            <div className="flex-1 pt-2">
                                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    {item.caption}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
