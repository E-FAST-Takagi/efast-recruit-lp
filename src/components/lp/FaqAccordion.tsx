"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqItems = [
    {
        q: "どんな学生が参加していますか？",
        a: "大学や学部・学年はさまざまです。\n共通しているのは、「考えたことを形にしたい」という姿勢です。\n特別なスキルや経験は前提にしていません。",
    },
    {
        q: "忙しくても参加できますか？",
        a: "関わり方は一つではありません。\n学業やバイトと両立しながら参加しているメンバーもいます。\n説明会で、実際の関わり方を聞いてみてください。",
    },
    {
        q: "途中でやめることはできますか？",
        a: "できます。\n無理に引き止めることはありません。\n続けるかどうかは、自分で決めてもらっています。",
    },
    {
        q: "企業インターンや営業系の学生団体と何が違いますか？",
        a: "E-FASTは学生主体で運営されています。\n指示を受けて動く立場ではなく、\n考え、判断し、進める側に立つ点が大きな違いです。",
    },
    {
        q: "説明会に参加したら、必ず入らないといけませんか？",
        a: "いいえ。\n話を聞いたうえで、参加しない選択もできます。\nその場で決める必要はありません。",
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
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="heading-lg text-foreground mb-12 md:mb-16 text-center"
                >
                    よくある質問
                </motion.h2>

                {/* アコーディオン */}
                <div className="divide-y divide-gray-100 border-t border-b border-gray-100">
                    {faqItems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="py-6"
                        >
                            <button
                                onClick={() => toggle(index)}
                                className="w-full flex items-start justify-between gap-4 text-left group"
                            >
                                <span className={`text-lg font-bold transition-colors ${openIndex === index ? "text-primary" : "text-foreground group-hover:text-primary/70"}`}>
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
                                        <p className="mt-4 text-gray-600 leading-relaxed whitespace-pre-line pl-0 md:pl-0">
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
