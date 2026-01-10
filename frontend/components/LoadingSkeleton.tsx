"use client";

export function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Winner Banner Skeleton */}
      <div className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-md">
        <div className="flex items-start gap-4">
          <div className="rounded-full bg-gray-700 h-14 w-14" />
          <div className="flex-1 space-y-3">
            <div className="h-8 bg-gray-700 rounded w-2/3" />
            <div className="h-4 bg-gray-700 rounded w-full" />
            <div className="flex items-center gap-6 mt-4">
              <div>
                <div className="h-3 bg-gray-700 rounded w-20 mb-2" />
                <div className="h-10 bg-gray-700 rounded w-16" />
              </div>
              <div className="h-12 w-px bg-white/20" />
              <div>
                <div className="h-3 bg-gray-700 rounded w-20 mb-2" />
                <div className="h-8 bg-gray-700 rounded w-16" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Skeleton */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Bar Chart Skeleton */}
        <div className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-md">
          <div className="h-6 bg-gray-700 rounded w-32 mb-4" />
          <div className="space-y-4">
            <div className="h-64 bg-gray-700 rounded" />
          </div>
        </div>

        {/* Radar Chart Skeleton */}
        <div className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-md">
          <div className="h-6 bg-gray-700 rounded w-40 mb-4" />
          <div className="space-y-4">
            <div className="h-64 bg-gray-700 rounded-full" />
          </div>
        </div>
      </div>

      {/* Detailed Analysis Skeleton */}
      <div className="grid gap-6 md:grid-cols-2">
        {[1, 2].map((i) => (
          <div key={i} className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-md space-y-4">
            <div className="h-6 bg-gray-700 rounded w-24 mb-4" />
            
            {/* Strengths */}
            <div>
              <div className="h-4 bg-gray-700 rounded w-20 mb-2" />
              <div className="h-3 bg-gray-700 rounded w-full mb-2" />
              <div className="h-3 bg-gray-700 rounded w-4/5" />
            </div>

            {/* Weaknesses */}
            <div>
              <div className="h-4 bg-gray-700 rounded w-24 mb-2" />
              <div className="h-3 bg-gray-700 rounded w-full mb-2" />
              <div className="h-3 bg-gray-700 rounded w-3/4" />
            </div>

            {/* Trade-offs */}
            <div>
              <div className="h-4 bg-gray-700 rounded w-20 mb-2" />
              <div className="h-3 bg-gray-700 rounded w-full mb-2" />
              <div className="h-3 bg-gray-700 rounded w-5/6" />
            </div>

            {/* Breakdown */}
            <div>
              <div className="h-4 bg-gray-700 rounded w-32 mb-2" />
              <div className="space-y-2">
                {[1, 2, 3, 4].map((j) => (
                  <div key={j} className="flex items-center justify-between">
                    <div className="h-3 bg-gray-700 rounded w-24" />
                    <div className="h-3 bg-gray-700 rounded w-8" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Break-even Analysis Skeleton */}
      <div className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-md">
        <div className="flex items-start gap-3">
          <div className="rounded-full bg-gray-700 h-5 w-5" />
          <div className="flex-1 space-y-2">
            <div className="h-5 bg-gray-700 rounded w-40 mb-2" />
            <div className="h-3 bg-gray-700 rounded w-full" />
            <div className="h-3 bg-gray-700 rounded w-4/5" />
          </div>
        </div>
      </div>

      {/* Loading Text */}
      <div className="text-center py-4">
        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-purple-500/10 border border-purple-500/30">
          <svg className="animate-spin h-5 w-5 text-purple-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="text-purple-300 font-medium">Analyzing options with AI...</span>
        </div>
      </div>
    </div>
  );
}
