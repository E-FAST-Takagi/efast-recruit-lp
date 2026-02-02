"use client";

import { motion } from "framer-motion";
import { Briefcase, TrendingUp, Users } from "lucide-react";

const values = [
    {
        icon: Briefcase,
        title: "実戦でのビジネス経験",
        description: "実際のプロジェクトに関わり、机上では得られない経験を積む",
    },
    {
        icon: TrendingUp,
        title: "就活で語れる実績",
        description: "結果とプロセスを説明できる具体的な実績を得る",
        highlight: true,
    },
    {
        icon: Users,
        title: "学生主体の意思決定",
        description: "自分たちで考え、選び、行動する経験",
    },
];

export default function ValueCards() {
    return (
        <section className="py-24 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-primary-dark leading-tight">
                        大学生活、<br />
                        このままで終わっていい？
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {values.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            className={`p-8 rounded-2xl border ${item.highlight
                                ? "bg-white border-primary border-t-4 shadow-xl translate-y-[-10px] md:scale-105 z-10"
                                : "bg-white border-gray-100 shadow-sm"
                                }`}
                        >
                            <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-6 ${item.highlight ? "bg-primary text-white" : "bg-gray-100 text-gray-600"
                                }`}>
                                <item.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-primary-dark">{item.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{item.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
