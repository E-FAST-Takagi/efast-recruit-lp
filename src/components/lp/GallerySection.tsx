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
                    className="text-sm font-bold tracking-widest text-primary uppercase mb-12 text-center md:text-left"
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
                            className={`relative overflow-hidden rounded-2xl ${index === 0 || index === 5
                                    ? "md:col-span-2 aspect-[16/9]"
                                    : "aspect-square"
                                }`}
                        >
                            <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                            <Image
                                src={item.asset}
                                alt={item.caption}
                                fill
                                className="object-cover transition-transform duration-700 hover:scale-110"
                            />
                            {/* キャプション */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                <span className="text-sm font-bold tracking-widest text-white uppercase translate-y-2 group-hover:translate-y-0 transition-transform">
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
