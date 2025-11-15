"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import JetCard from "@/components/JetCard";
import SearchBar from "@/components/SearchBar";
import { fighterJets, FighterJet } from "@/lib/jets";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredJets = useMemo(() => {
    if (!searchTerm.trim()) {
      return fighterJets;
    }

    const lowerSearchTerm = searchTerm.toLowerCase();
    return fighterJets.filter(
      (jet) =>
        jet.name.toLowerCase().includes(lowerSearchTerm) ||
        jet.country.toLowerCase().includes(lowerSearchTerm) ||
        jet.role.toLowerCase().includes(lowerSearchTerm) ||
        jet.generation.toLowerCase().includes(lowerSearchTerm)
    );
  }, [searchTerm]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
            Fighter Jet Flash Cards
          </h1>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto">
            Explore the world&apos;s most advanced fighter aircraft with interactive 3D cards
          </p>
        </motion.header>

        {/* Search Bar */}
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filteredCount={filteredJets.length}
          totalCount={fighterJets.length}
        />

        {/* Grid of Cards */}
        {filteredJets.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredJets.map((jet, index) => (
              <JetCard key={jet.id} jet={jet} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-white/70 text-xl">No fighter jets found matching your search.</p>
          </motion.div>
        )}

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 text-center text-white/50 text-sm"
        >
          <p>Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion</p>
        </motion.footer>
      </div>
    </main>
  );
}

