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
        <section className="py-32 md:py-48 lg:py-60 bg-gray-50 relative overflow-hidden">
            {/* Background Path/Wave */}
            <svg className="absolute top-1/2 left-0 w-full h-[600px] -translate-y-1/2 -z-10 opacity-10 pointer-events-none" viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,160L48,170.7C96,181,192,203,288,197.3C384,192,480,160,576,144C672,128,768,128,864,138.7C960,149,1056,171,1152,176C1248,181,1344,171,1392,165.3L1440,160" stroke="#007AFF" strokeWidth="4" strokeDasharray="20 20" />
            </svg>

            <div className="container-wide">
                {/* ヘッダー */}
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold text-foreground mb-24 md:mb-32 text-center"
                >
                    参加までの流れ
                </motion.h2>

                {/* ステップ grid */}
                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
                    {/* Connecting Line (Desktop) - adjusted to be behind */}
                    <div className="hidden md:block absolute top-[4rem] left-[10%] right-[10%] h-1 bg-gradient-to-r from-gray-200 via-primary/30 to-gray-200 -z-10 rounded-full" />

                    {steps.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.8 }}
                            className="flex flex-col items-center text-center relative"
                        >
                            {/* Number Circle (Huge) */}
                            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-white border-[6px] border-primary flex items-center justify-center text-5xl md:text-6xl font-bold text-primary mb-10 shadow-xl relative z-10 transition-transform hover:scale-105 duration-300">
                                {item.step}
                            </div>

                            {/* コンテンツ */}
                            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm w-full border border-gray-100 hover:border-primary/20 transition-all">
                                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                                    {item.title}
                                </h3>
                                <p className="text-base md:text-lg text-gray-500 leading-relaxed font-medium">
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
