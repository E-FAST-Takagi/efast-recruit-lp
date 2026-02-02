"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function CareerFlow() {
    return (
        <section className="py-24 bg-primary-dark text-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">E-FASTの先にある未来</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        E-FASTでの経験は、単発では終わりません。<br />
                        就職にも、起業にも、その先のキャリアにもつながっていく<br />
                        人材循環型のエコシステムを形成しています。
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    {/* Step 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center"
                    >
                        <div className="w-full bg-white/5 border border-white/10 p-8 rounded-2xl text-center backdrop-blur-sm">
                            <span className="text-accent text-sm font-bold tracking-widest uppercase mb-2 block">Current</span>
                            <h3 className="text-2xl font-bold text-white">E-FAST 実践コミュニティ</h3>
                            <p className="text-gray-400 mt-2">圧倒的なビジネス基礎戦闘力をつける</p>
                        </div>
                        <ArrowDown className="text-accent my-4 animate-bounce" />
                    </motion.div>

                    {/* Step 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
                    >
                        <div className="bg-gradient-to-br from-primary to-primary-light p-8 rounded-2xl border border-white/10 hover:border-accent/50 transition-colors">
                            <h3 className="text-xl font-bold mb-2">トップ企業へ就職</h3>
                            <p className="text-sm text-gray-300">
                                外資コンサル、総合商社、メガベンチャー等。<br />
                                「即戦力」として評価される実績を持つ。
                            </p>
                        </div>
                        <div className="bg-gradient-to-br from-primary to-primary-light p-8 rounded-2xl border border-white/10 hover:border-accent/50 transition-colors">
                            <h3 className="text-xl font-bold mb-2">起業・独立</h3>
                            <p className="text-sm text-gray-300">
                                E-FASTの仲間と共に創業、<br />
                                あるいは個人のスキルで独立する。
                            </p>
                        </div>
                    </motion.div>

                    {/* Step 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-col items-center mt-6"
                    >
                        <ArrowDown className="text-gray-600 mb-4" />
                        <div className="w-full bg-white/5 border border-white/10 border-dashed p-6 rounded-2xl text-center">
                            <h3 className="text-lg font-bold text-gray-300">Alumni Network</h3>
                            <p className="text-sm text-gray-500 mt-1">卒業後も続く、最強のアセット</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
