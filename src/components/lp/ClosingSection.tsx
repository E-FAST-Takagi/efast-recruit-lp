"use client";

import { motion } from "framer-motion";

export default function ClosingSection() {
  return (
    <section className="py-32 bg-primary-dark text-white text-center relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-12 tracking-tight">
            自分で選んだ経験は、<br />
            その先の人生に残る。
          </h2>

          <a
            href="#entry"
            className="inline-block px-12 py-5 bg-white text-primary-dark font-bold text-xl rounded-full hover:bg-gray-100 transition-colors shadow-2xl"
          >
            説明会に参加する
          </a>
          <p className="mt-8 text-sm text-gray-400">
            © 2026 E-FAST. All Rights Reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
