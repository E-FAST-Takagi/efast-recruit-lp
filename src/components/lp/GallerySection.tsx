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

export default function GallerySection() {
    return (
        <section className="py-20 md:py-28 lg:py-36 bg-white">
            <div className="container-wide">
                {/* ヘッダー */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-sm tracking-widest text-gray-400 uppercase mb-12"
                >
                    Gallery
                </motion.h2>

                {/* モザイクグリッド */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                    {galleryItems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className={`relative overflow-hidden rounded-lg ${
                                index === 0 || index === 5
                                    ? "md:col-span-2 aspect-[16/9]"
                                    : "aspect-square"
                            }`}
                        >
                            <Image
                                src={item.asset}
                                alt={item.caption}
                                fill
                                className="object-cover transition-transform duration-500 hover:scale-105"
                            />
                            {/* キャプション */}
                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                                <span className="text-xs tracking-widest text-white/80 uppercase">
                                    {item.caption}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
