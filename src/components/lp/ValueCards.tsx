"use client";

import { motion } from "framer-motion";
import NextImage from "next/image";

const values = [
    {
        num: "01",
        label: "Agency",
        title: "決める側に立つ",
        body: "会議に出て、意見を出し、判断に関わる。用意された答えをなぞるのではなく、自分の選択が前に進むかどうかを左右する立場を経験する。",
    },
    {
        num: "02",
        label: "Standard",
        title: "社会の基準で評価される",
        body: "やったかどうかでは終わらない。数字や反応という外部基準で結果が返り、判断の良し悪しがはっきり分かる環境に身を置く。",
    },
    {
        num: "03",
        label: "Continuity",
        title: "大学の外と向き合う",
        body: "学生同士で完結しない。実際に動いている社会と接しながら、卒業後も変わらない判断軸をつくっていく。",
    },
];

export default function ValueSection() {
    return (
        <section className="py-28 md:py-40 lg:py-52 bg-white overflow-hidden relative">
            {/* 背景装飾 */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none"
                style={{ backgroundImage: "radial-gradient(#007AFF 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                {/* ヘッダー */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24 md:mb-32"
                >
                    <span className="text-sm font-bold tracking-[0.2em] text-primary uppercase block mb-4">
                        Experience
                    </span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight">
                        <span className="text-primary mr-3 md:mr-5">E-FAST</span>で経験すること
                    </h2>
                </motion.div>

                {/* バリュー — エディトリアルレイアウト */}
                <div className="space-y-0 border-b border-gray-100">
                    {[
                        {
                            num: "01",
                            label: "Agency",
                            title: "決める側に立つ",
                            body: "会議に出て、意見を出し、判断に関わる。用意された答えをなぞるのではなく、自分の選択が前に進むかどうかを左右する立場を経験する。",
                            image: "/images/gallery-01.jpg"
                        },
                        {
                            num: "02",
                            label: "Standard",
                            title: "社会の基準で評価",
                            body: "やったかどうかでは終わらない。数字や反応という外部基準で結果が返り、判断の良し悪しがはっきり分かる環境に身を置く。",
                            image: "/images/gallery-05.jpg"
                        },
                        {
                            num: "03",
                            label: "Continuity",
                            title: "大学の外と向き合う",
                            body: "学生同士で完結しない。実際に動いている社会と接しながら、卒業後も変わらない判断軸をつくっていく。",
                            image: "/images/gallery-04.jpg"
                        },
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: index * 0.1,
                                duration: 0.8,
                                ease: [0.215, 0.61, 0.355, 1],
                            }}
                            className="group border-t border-gray-100 hover:bg-gray-50/50 transition-all duration-500"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 py-20 md:py-32 items-center relative overflow-hidden">
                                {/* インジケーターバー (hover) */}
                                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />

                                {/* 背景テキスト: ナンバー + ラベル (背後に配置) */}
                                <div className="absolute left-10 md:left-20 top-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-700">
                                    <span className="text-[12rem] md:text-[20rem] font-black font-serif leading-none block">
                                        {item.num}
                                    </span>
                                    <span className="text-4xl md:text-6xl font-black uppercase tracking-[0.2em] -mt-10 md:-mt-20 block">
                                        {item.label}
                                    </span>
                                </div>

                                {/* 左側: タイトル & 説明文 ( md:col-span-7 ) */}
                                <div className="md:col-start-2 md:col-span-6 relative z-10">
                                    <div className="flex flex-col gap-6 md:gap-8">
                                        <div className="flex items-baseline gap-4">
                                            <span className="text-2xl md:text-3xl font-serif text-primary/40 font-bold">
                                                {item.num}
                                            </span>
                                            <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight group-hover:text-primary transition-colors duration-300">
                                                {item.title}
                                            </h3>
                                        </div>
                                        <p className="text-lg md:text-xl text-gray-500 leading-relaxed font-bold group-hover:text-gray-900 transition-colors duration-500 max-w-xl">
                                            {item.body}
                                        </p>
                                    </div>
                                </div>

                                {/* 右側: 画像 ( md:col-span-4 に拡大 ) */}
                                <div className="md:col-span-4 md:col-end-12 relative z-10">
                                    <div className="relative aspect-[16/10] md:aspect-[4/3] rounded-2xl md:rounded-[2.5rem] overflow-hidden shadow-2xl group-hover:shadow-[0_40px_80px_-15px_rgba(0,122,255,0.2)] transition-all duration-700 scale-95 group-hover:scale-100">
                                        <NextImage
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

