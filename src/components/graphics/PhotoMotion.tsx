"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export function PhotoMotion({
  src,
  alt,
  className,
  priority,
  objectPosition = "center",
  fit = "cover",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  objectPosition?: string;
  /** "contain" shows the whole image with no crop, letterboxed on a flat background — use when cropping would lose real content (e.g. a UI screenshot). */
  fit?: "cover" | "contain";
}) {
  return (
    <div
      className={cn(
        "relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 shadow-card",
        fit === "contain" && "bg-navy-950",
        className,
      )}
    >
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: [1.1, 1.18, 1.1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 480px, 90vw"
          className={fit === "contain" ? "object-contain" : "object-cover"}
          style={{ objectPosition }}
        />
      </motion.div>
      {fit === "cover" && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent" />
          <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay" />
        </>
      )}
    </div>
  );
}
