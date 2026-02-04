"use client";

import { motion } from "framer-motion";

export default function StatementSection() {
    return (
        <section className="py-24 md:py-32 lg:py-40 bg-white">
            <div className="container-narrow text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="heading-lg text-gray-900 mb-10">
                        この場所で起きていること
                    </h2>
                    <div className="body-lg text-gray-600 leading-loose">
                        <p className="mb-6">
                            考えたことを、形にする。
                            <br />
                            判断したことが、結果として返ってくる。
                        </p>
                        <p>
                            その繰り返しを、学生のうちから経験する。
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
