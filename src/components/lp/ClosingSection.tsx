"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FinalCtaSection() {
  return (
    <section className="py-32 md:py-40 lg:py-48 bg-primary">
      <div className="container-narrow text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="heading-xl text-white mb-10">
            次の社会をつくる側へ。
          </h2>
          {/* CTA */}
          <a
            href="https://lin.ee/XXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-white text-primary font-bold text-xl rounded-full transition-all hover:bg-gray-100 hover:scale-105 shadow-xl hover:shadow-2xl"
          >
            説明会に参加する
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </a>
          <p className="mt-6 text-base text-white/60">
            まずは、話を聞くだけ。
          </p>
        </motion.div>

        {/* フッター */}
        <p className="mt-24 text-sm text-white/40">
          © 2026 E-FAST. All Rights Reserved.
        </p>
      </div>
    </section>
  );
}
