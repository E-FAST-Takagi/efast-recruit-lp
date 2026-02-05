"use client";

import { motion } from "framer-motion";
import { User, Activity, Globe } from "lucide-react";

const values = [
    {
        icon: User,
        label: "Agency",
        title: "決める側に立つ",
        body: "会議に出て、意見を出し、判断に関わる。\n用意された答えをなぞるのではなく、\n自分の選択が前に進むかどうかを左右する立場を経験する。",
        gradient: "from-blue-500/10 to-transparent"
    },
    {
        icon: Activity,
        label: "Standard",
        title: "社会の基準で評価される",
        body: "やったかどうかでは終わらない。\n数字や反応という外部基準で結果が返り、\n判断の良し悪しがはっきり分かる環境に身を置く。",
        gradient: "from-cyan-500/10 to-transparent"
    },
    {
        icon: Globe,
        label: "Continuity",
        title: "大学の外と向き合う",
        body: "学生同士で完結しない。\n実際に動いている社会と接しながら、\n卒業後も変わらない判断軸をつくっていく。",
        gradient: "from-indigo-500/10 to-transparent"
    },
];

export default function ValueSection() {
    return (
        <section className="py-24 md:py-40 lg:py-52 bg-white overflow-hidden relative">
            <div className="container-wide relative z-10">
                {/* ヘッダー */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 md:mb-32 text-center md:text-left"
                >
                    <h2 className="heading-lg text-foreground mb-6">
                        <span className="text-primary text-5xl md:text-6xl inline-block mb-2">E-FAST</span>
                        <span className="block text-3xl md:text-4xl mt-2">で経験すること</span>
                    </h2>
                    <p className="text-gray-500 text-xl font-medium">
                        ビジネス社会で通用する立ち位置が残る
                    </p>
                </motion.div>

                {/* 3カード (Large Scale) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
                    {values.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.7 }}
                            className="group relative flex flex-col justify-between p-10 md:p-12 min-h-[500px] md:min-h-[600px] bg-gray-50 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden"
                        >
                            {/* Abstract Background Image */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />

                            {/* Decorative Circle */}
                            <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/40 rounded-full blur-3xl group-hover:bg-white/60 transition-colors" />

                            <div>
                                {/* アイコン */}
                                <div className="relative w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-10 text-primary shadow-sm group-hover:scale-110 transition-transform duration-300">
                                    <item.icon className="w-10 h-10" />
                                </div>

                                {/* ラベル */}
                                <span className="relative text-sm font-bold tracking-[0.2em] text-primary/70 uppercase mb-4 block">
                                    {item.label}
                                </span>
                                {/* タイトル */}
                                <h3 className="relative text-3xl md:text-4xl font-bold text-foreground mb-8 leading-tight group-hover:text-primary transition-colors">
                                    {item.title}
                                </h3>
                            </div>

                            {/* 本文 */}
                            <p className="relative text-gray-600 text-base md:text-lg leading-loose whitespace-pre-line font-medium border-t border-gray-200 pt-8 mt-auto">
                                {item.body}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
