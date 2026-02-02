"use client";

import { motion } from "framer-motion";

const teams = [
    { name: "企画 / ビジネス", desc: "事業戦略の策定と実行" },
    { name: "クリエイティブ", desc: "世界観を形にする制作" },
    { name: "分析 / 改善", desc: "データに基づく意思決定" },
    { name: "エンジニア", desc: "価値を実装する技術力" },
];

export default function TeamGrid() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16 max-w-6xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-primary-dark">
                        E-FASTの<br />チーム構成
                    </h2>
                    <p className="mt-4 md:mt-0 text-gray-600 max-w-md">
                        役割に上下関係や序列はありません。<br />
                        それぞれの専門性を活かし、フラットに連携します。
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-6xl mx-auto">
                    {teams.map((team, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="group relative h-48 md:h-64 bg-gray-50 border border-gray-100 p-8 flex flex-col justify-between hover:bg-primary hover:border-primary transition-colors duration-300 rounded-xl overflow-hidden"
                        >
                            <h3 className="text-2xl font-bold text-primary-dark group-hover:text-white transition-colors">
                                {team.name}
                            </h3>
                            <p className="text-gray-500 group-hover:text-primary-light transition-colors">
                                {team.desc}
                            </p>

                            <div className="absolute bottom-4 right-4 w-12 h-12 border-2 border-gray-200 rounded-full flex items-center justify-center group-hover:border-white/30 group-hover:bg-white/10 transition-all">
                                <span className="text-gray-300 group-hover:text-white">→</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
