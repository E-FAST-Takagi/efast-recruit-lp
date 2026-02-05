"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const bullets = [
    "考えたことを、どこかで試してみたい",
    "決められた役割だけでは、少し物足りない",
    "学生のうちに、社会と接点を持ちたい",
    "このまま終わる感じが、少しだけ引っかかる",
];

export default function RelevanceSection() {
    return (
        <section className="py-20 md:py-28 lg:py-36 bg-white">
            <div className="container-narrow">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="bg-gray-50 rounded-3xl p-8 md:p-12 lg:p-16 border border-gray-100"
                >
                    <h2 className="heading-lg text-foreground mb-12 text-center">
                        もし、こんな感覚があるなら
                    </h2>
                    <ul className="space-y-6 max-w-2xl mx-auto">
                        {bullets.map((item, index) => (
                            <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-start gap-4 text-lg md:text-xl text-gray-700 leading-relaxed"
                            >
                                <CheckCircle2 className="w-7 h-7 text-primary flex-shrink-0 mt-0.5" />
                                <span>{item}</span>
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </section>
    );
}
