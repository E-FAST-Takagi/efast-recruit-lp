"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqItems = [
    {
        q: "どんな学生が参加していますか？",
        a: "大学や学部・学年はさまざまです。共通しているのは、「考えたことを形にしたい」という姿勢です。特別なスキルや経験は前提にしていません。",
    },
    {
        q: "忙しくても参加できますか？",
        a: "関わり方は一つではありません。学業やバイトと両立しながら参加しているメンバーもいます。説明会で、実際の関わり方を聞いてみてください。",
    },
    {
        q: "途中でやめることはできますか？",
        a: "できます。無理に引き止めることはありません。続けるかどうかは、自分で決めてもらっています。",
    },
    {
        q: "企業インターンや営業系の学生団体と何が違いますか？",
        a: "E-FASTは学生主体で運営されています。指示を受けて動く立場ではなく、考え、判断し、進める側に立つ点が大きな違いです。",
    },
    {
        q: "説明会に参加したら、必ず入らないといけませんか？",
        a: "いいえ。話を聞いたうえで、参加しない選択もできます。その場で決める必要はありません。",
    },
];

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20 md:py-28 lg:py-36 bg-white">
            <div className="container-narrow">
                {/* ヘッダー */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12 md:mb-20"
                >
                    <span className="text-sm font-bold tracking-[0.2em] text-primary uppercase block mb-4">
                        FAQ
                    </span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                        よくある質問
                    </h2>
                </motion.div>

                {/* アコーディオン */}
                <div className="divide-y divide-gray-100 border-t border-b border-gray-100">
                    {faqItems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="py-10"
                        >
                            <button
                                onClick={() => toggle(index)}
                                className="w-full flex items-start justify-between gap-4 text-left group"
                            >
                                <span className={`text-xl md:text-2xl font-bold transition-colors ${openIndex === index ? "text-primary" : "text-foreground group-hover:text-primary/70"}`}>
                                    {item.q}
                                </span>
                                <span className="flex-shrink-0 mt-1">
                                    {openIndex === index ? (
                                        <Minus className="w-6 h-6 text-primary" />
                                    ) : (
                                        <Plus className="w-6 h-6 text-gray-400 group-hover:text-primary transition-colors" />
                                    )}
                                </span>
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="mt-6 text-base md:text-lg text-gray-600 leading-relaxed font-medium">
                                            {item.a}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
