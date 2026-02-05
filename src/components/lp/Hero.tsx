"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative min-h-screen w-full overflow-hidden bg-white">
            {/* Split レイアウト */}
            <div className="flex flex-col lg:flex-row min-h-screen">
                {/* 左側: テキスト */}
                <div className="flex-1 flex flex-col justify-center px-6 md:px-12 lg:px-16 py-20 lg:py-0 order-2 lg:order-1 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="max-w-xl"
                    >
                        {/* メインコピー */}
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-foreground leading-tight tracking-tight mb-8">
                            <span className="text-primary">次の社会</span>を<br />つくる側へ。
                        </h1>

                        {/* サブコピー */}
                        <h2 className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed font-medium">
                            学生主体で運営される
                            <br />
                            実践型ビジネスコミュニティ <span className="text-primary font-bold">E-FAST</span>
                        </h2>

                        {/* サポートコピー */}
                        <p className="text-base md:text-lg text-gray-500 mb-12 leading-relaxed">
                            大学では触れられない
                            <br />
                            "本物のビジネスの現場"に立ち、
                            <br />
                            学生のまま、価値を生み出す力をつける。
                        </p>

                        {/* CTA */}
                        <motion.a
                            href="https://lin.ee/XXXXXXXX"
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-white font-bold text-lg rounded-full shadow-lg shadow-primary/30 transition-all hover:bg-primary-dark hover:scale-105 hover:shadow-xl"
                        >
                            説明会に参加する
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </motion.a>
                        <p className="mt-4 text-sm text-gray-400">
                            まずは、話を聞くだけ。
                        </p>
                    </motion.div>
                </div>

                {/* 右側: ビジュアル */}
                <div className="flex-1 relative min-h-[50vh] lg:min-h-screen order-1 lg:order-2">
                    <div className="absolute inset-0 bg-primary/5 z-10 mix-blend-overlay pointer-events-none" />
                    {/* Note: User should insure /images/hero.jpg exists or replace with valid path */}
                    <div className="relative w-full h-full bg-gray-100">
                        {/* Placeholder for Hero Image if file missing, otherwise Image component */}
                        <Image
                            src="/images/hero.jpg"
                            alt="議論する学生たち"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                    {/* オーバーレイ */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/90 lg:bg-gradient-to-r lg:from-white lg:via-white/20 lg:to-transparent" />
                </div>
            </div>

            {/* スクロールインジケーター */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-8 left-8 lg:left-12 hidden lg:flex flex-col items-center gap-2"
            >
                <span className="text-xs text-primary tracking-widest uppercase font-bold">
                    Scroll
                </span>
                <div className="w-px h-12 bg-primary/20">
                    <motion.div
                        className="w-full h-1/3 bg-primary"
                        animate={{ y: ["0%", "200%"] }}
                        transition={{
                            repeat: Infinity,
                            duration: 1.5,
                            ease: "easeInOut",
                        }}
                    />
                </div>
            </motion.div>
        </section>
    );
}
