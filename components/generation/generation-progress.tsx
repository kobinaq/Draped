"use client";

import { motion } from "framer-motion";

export function GenerationProgress() {
  return (
    <div className="rounded-lg border border-ink/10 bg-ink p-6 text-white">
      <p className="text-sm uppercase tracking-[0.2em] text-white/50">Rendering</p>
      <p className="mt-3 font-display text-3xl font-semibold">Interpreting silhouette, fabric, and fit</p>
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-brass"
          initial={{ width: "18%" }}
          animate={{ width: ["18%", "72%", "44%", "92%"] }}
          transition={{ duration: 4, repeat: Infinity, repeatType: "mirror" }}
        />
      </div>
    </div>
  );
}
