"use client";

import { motion } from "framer-motion";
import { User, Activity, Globe } from "lucide-react";

const values = [
    {
        icon: User,
        label: "Agency",
        title: "決める側に立つ",
        body: "会議に出て、意見を出し、判断に関わる。\n用意された答えをなぞるのではなく、\n自分の選択が前に進むかどうかを左右する立場を経験する。",
    },
    {
        icon: Activity,
        label: "Standard",
        title: "社会の基準で評価される",
        body: "やったかどうかでは終わらない。\n数字や反応という外部基準で結果が返り、\n判断の良し悪しがはっきり分かる環境に身を置く。",
    },
    {
        icon: Globe,
        label: "Continuity",
        title: "大学の外と向き合う",
        body: "学生同士で完結しない。\n実際に動いている社会と接しながら、\n卒業後も変わらない判断軸をつくっていく。",
    },
];

export default function ValueSection() {
    return (
        <section className="py-20 md:py-28 lg:py-36 bg-gray-50">
            <div className="container-wide">
                {/* ヘッダー */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 md:mb-20 text-center md:text-left"
                >
                    <h2 className="heading-lg text-foreground mb-4">
                        <span className="text-primary">E-FAST</span>で経験すること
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
                            className="group p-8 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[4rem] -mr-8 -mt-8 transition-all group-hover:scale-110" />

                            {/* アイコン */}
                            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <item.icon className="w-6 h-6" />
                            </div>

                            {/* ラベル */}
                            <span className="text-xs font-bold tracking-widest text-primary/60 uppercase mb-2 block">
                                {item.label}
                            </span>
                            {/* タイトル */}
                            <h3 className="text-xl font-bold text-foreground mt-2 mb-4 group-hover:text-primary transition-colors">
                                {item.title}
                            </h3>
                            {/* 本文 */}
                            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                                {item.body}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
