"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function EntrySection() {
    return (
        <section id="entry" className="py-24 bg-gray-50">
            <div className="container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-8 leading-normal">
                        今すぐ決める必要はありません。<br />
                        まずは話を聞いてください。
                    </h2>
                    <p className="text-gray-600 mb-10">
                        「自分にできるか不安」「もう少し詳しく知りたい」<br />
                        そんな状態で構いません。まずは60分の説明会で、<br />
                        E-FASTのリアルな雰囲気を体感してください。
                    </p>

                    <a
                        href="#"
                        className="inline-flex items-center gap-2 px-10 py-5 bg-primary text-white font-bold text-xl rounded-full hover:bg-primary-light transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                    >
                        説明会に参加する
                        <ArrowRight className="w-5 h-5" />
                    </a>
                    <p className="mt-4 text-sm text-gray-500">
                        無理な勧誘は一切ありません
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
