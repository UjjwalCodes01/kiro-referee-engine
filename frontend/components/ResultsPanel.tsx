"use client";

import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { AlertTriangle, CheckCircle2, Info, RefreshCw, TrendingDown, TrendingUp, Share2, Check } from "lucide-react";

interface ResultsPanelProps {
  results: any;
  onReset: () => void;
}

export function ResultsPanel({ results, onReset }: ResultsPanelProps) {
  const [shareStatus, setShareStatus] = useState<"idle" | "copied">("idle");

  if (!results || !results.options) {
    return null;
  }

  const { options, recommendation, breakeven, analysis, _isMockData } = results;

  const handleShare = async () => {
    const shareData = {
      optionA: options[0].name,
      optionB: options[1].name,
      winner: options[0].overallScore > options[1].overallScore ? options[0].name : options[1].name,
      scoreA: options[0].overallScore,
      scoreB: options[1].overallScore,
      recommendation: recommendation
    };

    const shareText = `The Referee Comparison:\n${shareData.optionA} (${shareData.scoreA}/10) vs ${shareData.optionB} (${shareData.scoreB}/10)\n\nWinner: ${shareData.winner}\n${shareData.recommendation}\n\nAnalyze your own tech choices at: ${window.location.origin}`;

    try {
      if (navigator.share) {
        // Use native share on mobile
        await navigator.share({
          title: "The Referee - Tech Comparison",
          text: shareText,
          url: window.location.href
        });
      } else {
        // Copy to clipboard on desktop
        await navigator.clipboard.writeText(shareText);
        setShareStatus("copied");
        setTimeout(() => setShareStatus("idle"), 2000);
      }
    } catch (error) {
      console.error("Share failed:", error);
    }
  };

  // Prepare data for bar chart
  const barChartData = options.map((option: any) => ({
    name: option.name,
    score: option.overallScore,
  }));

  // Prepare data for radar chart
  const radarData = Object.keys(options[0].breakdown || {}).map((key) => ({
    category: key,
    [options[0].name]: options[0].breakdown[key],
    [options[1].name]: options[1].breakdown[key],
  }));

  const winner = options[0].overallScore > options[1].overallScore ? options[0] : options[1];
  const loser = winner === options[0] ? options[1] : options[0];

  return (
    <div className="space-y-6">
      {/* Mock Data Warning */}
      {_isMockData && (
        <div className="rounded-2xl border border-yellow-500/30 bg-yellow-500/10 p-4 backdrop-blur-md">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-yellow-400 mb-1">Demo Mode Active</h3>
              <p className="text-sm text-gray-300">
                Using pre-configured comparison data for demonstration. To get AI-powered analysis, add OpenAI API credits to your account or use a different API key.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Winner Banner */}
      <div className="rounded-2xl border border-green-500/30 bg-gradient-to-r from-green-500/10 to-emerald-500/10 p-6 backdrop-blur-md">
        <div className="flex items-start gap-4">
          <div className="rounded-full bg-green-500/20 p-3">
            <CheckCircle2 className="h-8 w-8 text-green-400" />
          </div>
          <div className="flex-1">
            <h2 className="mb-2 text-2xl font-bold text-white">
              Winner: {winner.name}
            </h2>
            <p className="text-lg text-gray-300">{recommendation}</p>
            <div className="mt-4 flex items-center gap-6">
              <div>
                <p className="text-sm text-gray-400">Overall Score</p>
                <p className="text-3xl font-bold text-green-400">{winner.overallScore}/10</p>
              </div>
              <div className="h-12 w-px bg-white/20" />
              <div>
                <p className="text-sm text-gray-400">vs {loser.name}</p>
                <p className="text-2xl font-semibold text-gray-400">{loser.overallScore}/10</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Bar Chart */}
        <div className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-md">
          <h3 className="mb-4 text-lg font-semibold text-white">Overall Scores</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" domain={[0, 10]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1F2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="score" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity={1} />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity={1} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar Chart */}
        <div className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-md">
          <h3 className="mb-4 text-lg font-semibold text-white">Multi-Dimensional Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#374151" />
              <PolarAngleAxis dataKey="category" stroke="#9CA3AF" />
              <PolarRadiusAxis domain={[0, 10]} stroke="#9CA3AF" />
              <Radar
                name={options[0].name}
                dataKey={options[0].name}
                stroke="#8B5CF6"
                fill="#8B5CF6"
                fillOpacity={0.5}
              />
              <Radar
                name={options[1].name}
                dataKey={options[1].name}
                stroke="#3B82F6"
                fill="#3B82F6"
                fillOpacity={0.5}
              />
              <Legend />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1F2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Analysis Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {options.map((option: any, index: number) => (
          <div
            key={index}
            className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-md"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">{option.name}</h3>
              <div className="rounded-lg bg-purple-500/20 px-3 py-1 text-lg font-bold text-purple-300">
                {option.overallScore}/10
              </div>
            </div>

            {/* Strengths */}
            <div className="mb-4">
              <div className="mb-2 flex items-center gap-2 text-green-400">
                <TrendingUp className="h-4 w-4" />
                <h4 className="text-sm font-semibold">Strengths</h4>
              </div>
              <p className="text-sm text-gray-300">{option.strengths}</p>
            </div>

            {/* Weaknesses */}
            <div className="mb-4">
              <div className="mb-2 flex items-center gap-2 text-red-400">
                <TrendingDown className="h-4 w-4" />
                <h4 className="text-sm font-semibold">Weaknesses</h4>
              </div>
              <p className="text-sm text-gray-300">{option.weaknesses}</p>
            </div>

            {/* Trade-offs */}
            <div className="rounded-lg bg-yellow-500/10 border border-yellow-500/30 p-3">
              <div className="mb-1 flex items-center gap-2 text-yellow-400">
                <AlertTriangle className="h-4 w-4" />
                <h4 className="text-sm font-semibold">Key Trade-offs</h4>
              </div>
              <p className="text-sm text-gray-300">{option.tradeoffs}</p>
            </div>

            {/* Breakdown Scores */}
            {option.breakdown && (
              <div className="mt-4 space-y-2">
                <h4 className="text-sm font-semibold text-gray-400">Detailed Breakdown</h4>
                {Object.entries(option.breakdown).map(([key, value]: [string, any]) => (
                  <div key={key} className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">{key}</span>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                          style={{ width: `${(value / 10) * 100}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-sm font-medium text-white">
                        {value}/10
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Break-even Analysis */}
      {breakeven && (
        <div className="rounded-2xl border border-blue-500/30 bg-blue-500/10 p-6 backdrop-blur-md">
          <div className="mb-3 flex items-center gap-2 text-blue-400">
            <Info className="h-5 w-5" />
            <h3 className="text-lg font-semibold">Break-even Analysis</h3>
          </div>
          <p className="text-gray-300">{breakeven}</p>
        </div>
      )}

      {/* Additional Analysis */}
      {analysis && (
        <div className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-md">
          <h3 className="mb-3 text-lg font-semibold text-white">Additional Insights</h3>
          <p className="text-gray-300 whitespace-pre-line">{analysis}</p>
        </div>
      )}

      {/* Reset & Share Buttons */}
      <div className="flex justify-center gap-4">
        <button
          onClick={handleShare}
          className="flex items-center gap-2 rounded-lg border border-purple-500/30 bg-purple-500/10 px-6 py-3 font-medium text-purple-300 transition-colors hover:bg-purple-500/20"
        >
          {shareStatus === "copied" ? (
            <>
              <Check className="h-4 w-4" />
              Copied!
            </>
          ) : (
            <>
              <Share2 className="h-4 w-4" />
              Share Results
            </>
          )}
        </button>
        <button
          onClick={onReset}
          className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10"
        >
          <RefreshCw className="h-4 w-4" />
          New Comparison
        </button>
      </div>
    </div>
  );
}
