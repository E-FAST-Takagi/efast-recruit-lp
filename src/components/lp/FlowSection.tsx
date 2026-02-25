"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const steps = [
    {
        step: "01",
        label: "ENTRY",
        title: "説明会に申し込む",
        captions: ["オンライン開催", "所要時間：約60分", "参加費：無料"],
    },
    {
        step: "02",
        label: "KNOW",
        title: "E-FASTを知る",
        captions: ["E-FASTの考え方", "実際の活動内容", "質問タイムあり"],
    },
    {
        step: "03",
        label: "START",
        title: "踏み出す",
        captions: ["無理な勧誘無し", "その場で決める必要無し"],
    },
];

export default function FlowSection() {
    return (
        <section className="py-32 md:py-48 lg:py-60 bg-white relative overflow-hidden">
            {/* 背景装飾: 巨大な数字の透かし */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-black text-gray-50 leading-none select-none pointer-events-none -z-10">
                PATH
            </div>

            <div className="container-wide">
                {/* ヘッダー */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24 md:mb-40"
                >
                    <span className="text-sm font-bold tracking-[0.2em] text-primary uppercase block mb-4">
                        Process
                    </span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                        参加までの3ステップ
                    </h2>
                </motion.div>

                {/* ステップ */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 max-w-7xl mx-auto">
                    {steps.map((item, index) => (
                        <div key={index} className="flex h-full">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.2,
                                    duration: 0.8,
                                }}
                                className="flex-1 group relative pb-12 lg:pb-0 h-full"
                            >
                                {/* 数字とラベルの背景テキスト (さらに大きく) */}
                                <div className="absolute -top-14 -left-6 text-8xl md:text-9xl font-black text-primary/5 group-hover:text-primary/10 transition-colors duration-500 italic select-none pointer-events-none">
                                    {item.step}
                                </div>

                                <div className="bg-gray-50/50 backdrop-blur-sm p-12 md:p-16 rounded-[2.5rem] border border-gray-100 hover:border-primary/40 transition-all duration-500 hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.05)] relative z-10 w-full h-full flex flex-col">
                                    <div className="flex items-center gap-5 mb-8">
                                        <span className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center font-bold text-2xl shadow-xl shadow-primary/20">
                                            {index + 1}
                                        </span>
                                        <span className="text-xs font-bold tracking-[0.4em] text-primary/40 uppercase">
                                            {item.label}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-10 group-hover:text-primary transition-colors min-h-[3rem] flex items-center">
                                        {item.title}
                                    </h3>

                                    {/* キャプション */}
                                    <div className="flex flex-col gap-4 mt-auto">
                                        {item.captions.map((cap, i) => (
                                            <div key={i} className="flex items-center gap-4">
                                                <div className="w-2 h-2 rounded-full bg-primary/20" />
                                                <span className="text-lg text-gray-500 font-bold">
                                                    {cap}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* LG以上での接続矢印 (位置調整) */}
                                {index < steps.length - 1 && (
                                    <div className="hidden lg:flex absolute -right-12 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-white shadow-2xl border border-gray-50 items-center justify-center text-primary/40 group-hover:text-primary group-hover:scale-110 transition-all duration-500">
                                        <ArrowRight className="w-8 h-8" />
                                    </div>
                                )}
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

