"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

/* 右側に表示する画像群 */
const heroImages = [
    { src: "/images/hero.jpg", alt: "議論する学生たち" },
    { src: "/images/team.jpg", alt: "チームミーティング" },
    { src: "/images/value.jpg", alt: "価値を生み出す現場" },
    { src: "/images/gallery-02.jpg", alt: "ディスカッション" },
];

export default function Hero() {
    const [current, setCurrent] = useState(0);

    const next = useCallback(() => {
        setCurrent((prev) => (prev + 1) % heroImages.length);
    }, []);

    useEffect(() => {
        const timer = setInterval(next, 5000);
        return () => clearInterval(timer);
    }, [next]);

    return (
        <section className="relative min-h-screen w-full overflow-hidden bg-white">
            {/* スプリットレイアウト: 綺麗に50/50で分割 */}
            <div className="flex flex-col lg:flex-row min-h-screen">
                {/* ── 左側: テキスト ── */}
                {/* 
                    位置調整: 
                    前回(pl-10)は左により過ぎ、前々回(px-12 items-center)は右により過ぎ。
                    `lg:pl-20 xl:pl-32` 程度に設定し、左寄せしつつも極端にならない位置へ。
                */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 md:px-12 lg:pl-20 lg:pr-16 xl:pl-32 xl:pr-24 py-20 lg:py-0 order-2 lg:order-1 relative overflow-hidden">
                    {/* 背景画像（夜景＋白オーバーレイ） */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/night-city.jpg"
                            alt="日本の夜景"
                            fill
                            className="object-cover"
                            priority
                        />
                        {/* オーバーレイを 75% に設定し、ブラーを少し強めて (4px) 視認性を確保 */}
                        <div className="absolute inset-0 bg-white/75 backdrop-blur-[4px]" />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="w-full max-w-xl lg:max-w-2xl xl:max-w-3xl relative z-10"
                    >
                        {/* メインコピー — 一行 */}
                        {/* `drop-shadow-sm` を追加して文字を浮き立たせる */}
                        <h1
                            className="font-bold text-foreground leading-none tracking-tighter mb-10 whitespace-nowrap drop-shadow-sm"
                            style={{ fontSize: "clamp(2rem, 4.5vw, 4rem)" }}
                        >
                            次の<span className="text-primary">社会</span>
                            をつくる側へ。
                        </h1>

                        {/* サブコピー: すべての文字サイズを統一し、各行の不自然な改行を防止 */}
                        <div className="space-y-6 mb-12 drop-shadow-sm">
                            <p className="text-lg md:text-xl lg:text-2xl text-gray-900 leading-relaxed font-bold">
                                <span className="inline-block lg:whitespace-nowrap">学生主体で運営される実践型ビジネスコミュニティ</span>
                                <br />
                                <span className="inline-block lg:whitespace-nowrap text-primary font-bold">E-FAST</span>
                            </p>
                            <p className="text-lg md:text-xl lg:text-2xl text-gray-900 leading-relaxed font-bold">
                                <span className="inline-block lg:whitespace-nowrap">大学では触れられない"本物のビジネスの現場"に立ち、</span>
                                <br />
                                <span className="inline-block lg:whitespace-nowrap">学生のまま、価値を生み出す力をつける。</span>
                            </p>
                        </div>

                        {/* CTA: ボタンのサイズを拡大 (px-8 py-4 -> px-10 py-5, text-lg -> text-xl) */}
                        <motion.a
                            href="https://lin.ee/XXXXXXXX"
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="group inline-flex items-center gap-3 px-10 py-5 bg-primary text-white font-bold text-xl rounded-full shadow-lg shadow-primary/30 transition-all hover:bg-primary-dark hover:scale-105 hover:shadow-xl"
                        >
                            説明会に参加する
                            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </motion.a>
                        {/* 補足テキストのサイズを拡大 (text-sm -> text-base) */}
                        <p className="mt-5 text-base text-gray-700 font-bold drop-shadow-sm">
                            まずは、話を聞くだけ。
                        </p>
                    </motion.div>
                </div>

                {/* ── 右側: 画像クロスフェード ── */}
                {/* w-full lg:w-1/2 で正確に右半分の領域を確保 */}
                <div className="w-full lg:w-1/2 relative min-h-[50vh] lg:min-h-screen order-1 lg:order-2 overflow-hidden bg-gray-100">
                    {/* PCでのシャープな2分割線を強調 */}
                    <div className="hidden lg:block absolute inset-y-0 left-0 w-[1px] bg-gray-300 z-20" />

                    {/* 全画像を常にレンダリングし opacity で切り替え（端の乱れ防止） */}
                    {heroImages.map((img, i) => (
                        <motion.div
                            key={i}
                            initial={false}
                            animate={{
                                opacity: i === current ? 1 : 0,
                                scale: i === current ? 1 : 1.05,
                            }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            className="absolute inset-0"
                            style={{ zIndex: i === current ? 1 : 0 }}
                        >
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                className="object-cover"
                                priority={i === 0}
                            />
                        </motion.div>
                    ))}

                    {/* グラデーションオーバーレイ — PC版は削除して完全2分割 */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{ zIndex: 10 }}
                    >
                        <div className="lg:hidden absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" />
                    </div>

                    {/* インジケーター */}
                    <div
                        className="absolute bottom-6 right-6 flex gap-1.5"
                        style={{ zIndex: 20 }}
                    >
                        {heroImages.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrent(i)}
                                className={`h-1.5 rounded-full transition-all duration-500 ${i === current
                                    ? "w-8 bg-white"
                                    : "w-1.5 bg-white/50 hover:bg-white/80"
                                    }`}
                                aria-label={`画像 ${i + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* スクロールインジケーター - 正確に画面中央(分割線上)に配置 */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-3 z-30"
            >
                <div className="bg-white/90 backdrop-blur-md px-4 py-3 rounded-full shadow-xl border border-gray-100 flex flex-col items-center gap-3">
                    <span className="text-[10px] text-primary tracking-widest uppercase font-bold leading-none">
                        Scroll
                    </span>
                    <div className="w-[2px] h-10 bg-gray-200 overflow-hidden rounded-full shadow-inner">
                        <motion.div
                            className="w-full h-1/2 bg-primary"
                            animate={{ y: ["-100%", "200%"] }}
                            transition={{
                                repeat: Infinity,
                                duration: 2,
                                ease: "easeInOut",
                            }}
                        />
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
