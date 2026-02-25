"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const galleryItems = [
    { caption: "Meeting", asset: "/images/gallery-01.jpg" },
    { caption: "Discussion", asset: "/images/gallery-02.jpg" },
    { caption: "Working", asset: "/images/gallery-03.jpg" },
    { caption: "Outside", asset: "/images/gallery-04.jpg" },
    { caption: "Review", asset: "/images/gallery-05.jpg" },
    { caption: "Build", asset: "/images/gallery-06.jpg" },
];

// 無限ループのために2回分用意
const doubledItems = [...galleryItems, ...galleryItems];

export default function GallerySection() {
    return (
        <section className="py-20 md:py-28 lg:py-36 bg-gray-50 overflow-hidden">
            <div className="mb-12 md:mb-20 px-6">
                {/* ヘッダー */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <span className="text-sm font-bold tracking-[0.2em] text-primary uppercase block mb-4">
                        Gallery
                    </span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                        活動の断片
                    </h2>
                </motion.div>
            </div>

            {/* 無限スクロールコンテナ */}
            <div className="relative w-full flex overflow-hidden">
                <motion.div
                    className="flex shrink-0 gap-4 md:gap-6 px-2 md:px-3"
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 40,
                        ease: "linear",
                        repeat: Infinity
                    }}
                >
                    {doubledItems.map((item, index) => (
                        <div
                            key={index}
                            className="relative w-[300px] md:w-[500px] lg:w-[700px] aspect-[4/3] md:aspect-[16/10] rounded-2xl md:rounded-[2rem] overflow-hidden group shadow-lg"
                        >
                            <Image
                                src={item.asset}
                                alt={item.caption}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            {/* ホバー時のオーバーレイ */}
                            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 text-white z-10">
                                <span className="text-sm md:text-base font-bold tracking-[0.2em] uppercase">
                                    {item.caption}
                                </span>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* 下部キャプション */}
            <div className="mt-12 text-center">
                <p className="text-gray-400 text-sm md:text-base font-medium">
                    メンバーの活動の一部をご紹介 | スケールする日常
                </p>
            </div>
        </section>
    );
}

