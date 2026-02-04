"use client";

import { motion } from "framer-motion";

const bullets = [
    "考えたことを、どこかで試してみたい",
    "決められた役割だけでは、少し物足りない",
    "学生のうちに、社会と接点を持ちたい",
    "このまま終わる感じが、少しだけ引っかかる",
];

export default function RelevanceSection() {
    return (
        <section className="py-20 md:py-28 lg:py-36 bg-gray-50">
            <div className="container-narrow">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="heading-lg text-gray-900 mb-12">
                        もし、こんな感覚があるなら
                    </h2>
                    <ul className="space-y-5">
                        {bullets.map((item, index) => (
                            <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-lg md:text-xl text-gray-600 leading-relaxed pl-6 border-l-2 border-gray-200"
                            >
                                {item}
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </section>
    );
}
