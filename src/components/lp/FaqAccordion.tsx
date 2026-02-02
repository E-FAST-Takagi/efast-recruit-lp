"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        q: "未経験でも参加可能ですか？",
        a: "可能です。むしろ未経験の方こそ歓迎します。E-FASTには体系的なオンボーディングと研修制度があり、熱意さえあればゼロからスキルを身につけられる環境が整っています。",
    },
    {
        q: "活動時間はどれくらいですか？",
        a: "個人の裁量によりますが、週10時間〜程度を目安としています。授業やテスト期間は柔軟に調整可能です。ただし、成果を出すためには一定のコミットメントが求められます。",
    },
    {
        q: "学年制限はありますか？",
        a: "ありません。大学1年生から4年生、大学院生まで幅広く歓迎します。学年に関係なく、実力と意欲で評価されるフラットな組織です。",
    },
    {
        q: "無理な勧誘はありませんか？",
        a: "一切ありません。私たちは「共感」を重視しています。説明会で話を聞いていただき、ご自身に合わないと感じれば辞退していただいて構いません。強引な引き留め等は行いません。",
    },
];

export default function FaqAccordion() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 max-w-3xl">
                <h2 className="text-3xl font-bold text-center mb-16 text-primary-dark">よくあるご質問</h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border-b border-gray-200">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
                            >
                                <span className="text-lg font-bold text-gray-800 group-hover:text-primary transition-colors">
                                    {faq.q}
                                </span>
                                <span className="text-primary-light">
                                    {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                </span>
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="pb-6 text-gray-600 leading-relaxed pr-8">
                                            {faq.a}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
