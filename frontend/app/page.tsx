"use client";

import { useState } from "react";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { Meteors } from "@/components/ui/meteors";
import { ComparisonForm } from "@/components/ComparisonForm";
import { ResultsPanel } from "@/components/ResultsPanel";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { Sparkles } from "lucide-react";

export default function Home() {
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCompare = async (data: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to compare options");
      }
      
      const result = await response.json();
      setResults(result);
    } catch (error: any) {
      console.error("Comparison failed:", error);
      setError(error.message || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    setError(null);
    setResults(null);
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
          {!results && !loading && !error && (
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

          {/* Error Message */}
          {error && (
            <div className="mx-auto max-w-4xl mb-8">
              <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 backdrop-blur-md">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-red-500/20 p-2">
                    <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-red-400 mb-2">Comparison Failed</h3>
                    <p className="text-red-300 mb-4">{error}</p>
                    <button
                      onClick={handleRetry}
                      className="rounded-lg bg-red-500/20 px-4 py-2 text-sm font-medium text-red-300 transition-colors hover:bg-red-500/30"
                    >
                      Try Again
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Comparison Form */}
          <div className="mx-auto max-w-4xl">
            <ComparisonForm onSubmit={handleCompare} loading={loading} />
          </div>

          {/* Loading Skeleton */}
          {loading && (
            <div className="mx-auto max-w-6xl mt-8">
              <LoadingSkeleton />
            </div>
          )}

          {/* Results Panel */}
          {results && !loading && (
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
                <a href="https://github.com/UjjwalCodes01/kiro-referee-engine" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
                <a href="https://builder.aws.com/content/37TpsFzQbJtUGnF12QzZ8PqMBmD/building-the-referee-how-kiro-accelerated-ai-powered-tech-comparison-tool-development-by-6-hours" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Blog Post</a>
                <a href="https://github.com/UjjwalCodes01/kiro-referee-engine#readme" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Documentation</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}

