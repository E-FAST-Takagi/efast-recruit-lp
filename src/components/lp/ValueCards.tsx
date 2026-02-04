"use client";

import { motion } from "framer-motion";

const values = [
    {
        label: "Card 01｜主体性（Agency）",
        title: "決める側に立つ",
        body: "会議に出て、意見を出し、判断に関わる。\n用意された答えをなぞるのではなく、\n自分の選択が前に進むかどうかを左右する立場を経験する。",
    },
    {
        label: "Card 02｜社会基準（Standard）",
        title: "社会の基準で評価される",
        body: "やったかどうかでは終わらない。\n数字や反応という外部基準で結果が返り、\n判断の良し悪しがはっきり分かる環境に身を置く。",
    },
    {
        label: "Card 03｜継続価値（Continuity）",
        title: "大学の外と向き合う",
        body: "学生同士で完結しない。\n実際に動いている社会と接しながら、\n卒業後も変わらない判断軸をつくっていく。",
    },
];

export default function ValueSection() {
    return (
        <section className="py-20 md:py-28 lg:py-36 bg-white">
            <div className="container-wide">
                {/* ヘッダー */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 md:mb-20"
                >
                    <h2 className="heading-lg text-gray-900 mb-4">
                        E-FASTで経験すること
                    </h2>
                    <p className="text-gray-500 text-lg">
                        ビジネス社会で通用する立ち位置が残る
                    </p>
                </motion.div>

                {/* 3カード */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {values.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            className="group p-8 bg-gray-50 rounded-xl border border-gray-100 hover:bg-gray-900 hover:border-gray-900 transition-all duration-300"
                        >
                            {/* ラベル */}
                            <span className="text-xs tracking-wide text-gray-400 group-hover:text-gray-500 transition-colors">
                                {item.label}
                            </span>
                            {/* タイトル */}
                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-white mt-4 mb-4 transition-colors">
                                {item.title}
                            </h3>
                            {/* 本文 */}
                            <p className="text-gray-600 group-hover:text-gray-300 text-sm leading-relaxed whitespace-pre-line transition-colors">
                                {item.body}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
