"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FighterJet, countryGradients } from "@/lib/jets";

interface JetCardProps {
  jet: FighterJet;
  index: number;
}

export default function JetCard({ jet, index }: JetCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const gradientClass = countryGradients[jet.country] || "from-gray-500/20 via-gray-600/20 to-gray-500/20";

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
      className="h-[500px] perspective-1000"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        className="relative w-full h-full cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front of card */}
        <div
          className="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden"
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
        >
          <div className={`relative w-full h-full bg-gradient-to-br ${gradientClass} backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl`}>
            <div className="absolute inset-0 bg-black/30 rounded-2xl" />
            <div className="relative z-10 h-full flex flex-col">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={jet.imagePath}
                  alt={jet.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute top-4 right-4 text-4xl">{jet.flagEmoji}</div>
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2 text-white">{jet.name}</h2>
                  <p className="text-white/80 mb-4">{jet.country}</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-white/70 text-sm">Max Speed</span>
                      <span className="text-white font-semibold">{jet.maxSpeed.toLocaleString()} km/h</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/70 text-sm">Role</span>
                      <span className="text-white font-semibold">{jet.role}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/70 text-sm">Generation</span>
                      <span className="text-white font-semibold">{jet.generation}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <p className="text-white/60 text-xs text-center">Click to flip</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div
          className="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className={`relative w-full h-full bg-gradient-to-br ${gradientClass} backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl`}>
            <div className="absolute inset-0 bg-black/30 rounded-2xl" />
            <div className="relative z-10 h-full p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-white">{jet.name}</h2>
                  <span className="text-3xl">{jet.flagEmoji}</span>
                </div>
                <p className="text-white/90 text-sm leading-relaxed mb-6">{jet.description}</p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <span className="text-white/70 text-sm">First Flight</span>
                    <span className="text-white font-semibold">{jet.firstFlight}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <span className="text-white/70 text-sm">Status</span>
                    <span className="text-white font-semibold">{jet.status}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <span className="text-white/70 text-sm">Max Speed</span>
                    <span className="text-white font-semibold">{jet.maxSpeed.toLocaleString()} km/h</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-white/70 text-sm">Generation</span>
                    <span className="text-white font-semibold">{jet.generation}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-white/60 text-xs text-center">Click to flip back</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

