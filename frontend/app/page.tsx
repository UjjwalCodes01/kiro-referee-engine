"use client";

import { useState } from "react";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { Meteors } from "@/components/ui/meteors";
import { ComparisonForm } from "@/components/ComparisonForm";
import { ResultsPanel } from "@/components/ResultsPanel";
import { Sparkles } from "lucide-react";

export default function Home() {
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleCompare = async (data: any) => {
    setLoading(true);
    try {
      const response = await fetch("/api/compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      setResults(result);
    } catch (error) {
      console.error("Comparison failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      {/* Animated Background */}
      <DottedGlowBackground
        className="absolute inset-0"
        gap={20}
        radius={2}
        color="rgba(100, 100, 255, 0.3)"
        glowColor="rgba(100, 100, 255, 0.8)"
        speedMin={0.2}
        speedMax={0.8}
      />
      
      {/* Meteors Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <Meteors number={30} />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-white/10 bg-black/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 p-2">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">The Referee</h1>
                  <p className="text-sm text-gray-400">AI-Powered Tech Comparison</p>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  Powered by AI
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-8 md:py-12">
          {/* Hero Section */}
          {!results && !loading && (
            <div className="mb-12 text-center">
              <h2 className="mb-4 bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-4xl font-bold text-transparent md:text-6xl">
                Compare. Analyze. Decide.
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-gray-300 md:text-xl">
                Stop drowning in tech documentation. Get AI-powered comparisons with weighted scoring, 
                trade-off analysis, and break-even calculations in seconds.
              </p>
            </div>
          )}

          {/* Comparison Form */}
          <div className="mx-auto max-w-4xl">
            <ComparisonForm onSubmit={handleCompare} loading={loading} />
          </div>

          {/* Results Panel */}
          {results && (
            <div className="mx-auto max-w-6xl mt-8">
              <ResultsPanel results={results} onReset={() => setResults(null)} />
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="border-t border-white/10 bg-black/50 backdrop-blur-sm mt-20">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
              <p>
                Built for <span className="text-purple-400 font-semibold">Kiro Week 6 Challenge</span> | 
                AI for Bharat 2026
              </p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">GitHub</a>
                <a href="#" className="hover:text-white transition-colors">Blog Post</a>
                <a href="#" className="hover:text-white transition-colors">Documentation</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}

